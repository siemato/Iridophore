import { Welford } from '../math/stats.ts';
import { defineTool } from './registry.ts';

defineTool({
  name: 'stats',
  description: 'Compute count, mean, variance and standard deviation for numbers.',
  run(args, context) {
    const values = args.map((arg) => Number(arg));
    if (values.length === 0 || values.some((value) => !Number.isFinite(value))) {
      throw new Error('usage: tools run stats -- <number...>');
    }
    const accumulator = new Welford();
    for (const value of values) accumulator.push(value);
    context.out(
      JSON.stringify(
        {
          count: accumulator.count,
          mean: accumulator.mean.toString(),
          variance: accumulator.variance().toString(),
          stddev: accumulator.stddev().toString(),
        },
        null,
        2,
      ),
    );
  },
});

import { defineTool } from './registry.ts';

defineTool({
  name: 'echo',
  description: 'Print the arguments back, space-separated.',
  run(args, context) {
    context.out(args.join(' '));
  },
});

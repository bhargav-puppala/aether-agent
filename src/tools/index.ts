import type { ToolCall, ToolDefinition, ToolName } from '../types/tool';
import { calculate } from './calculate';
import { getTime } from './time';
import { searchWikipedia } from './wikipedia';

export const toolDefinitions: ToolDefinition[] = [
  {
    name: 'getTime',
    description: 'Returns the current local date and time.',
    arguments: 'No arguments.'
  },
  {
    name: 'searchWikipedia',
    description: 'Fetches a short summary from Wikipedia for a topic.',
    arguments: '{ "query": "topic to search" }'
  },
  {
    name: 'calculate',
    description: 'Safely evaluates a simple math expression.',
    arguments: '{ "expression": "2 + 2 * 3" }'
  }
];

export async function runTool(call: ToolCall) {
  switch (call.name) {
    case 'getTime':
      return getTime();
    case 'searchWikipedia':
      return searchWikipedia(call.arguments.query ?? '');
    case 'calculate':
      return calculate(call.arguments.expression ?? '');
    default: {
      const neverTool: never = call.name;
      throw new Error(`Unsupported tool: ${neverTool as ToolName}`);
    }
  }
}
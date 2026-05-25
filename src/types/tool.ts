export type ToolName = 'getTime' | 'searchWikipedia' | 'calculate';

export interface ToolCall<TName extends ToolName = ToolName> {
  name: TName;
  arguments: Record<string, string>;
}

export interface ToolDefinition {
  name: ToolName;
  description: string;
  arguments: string;
}
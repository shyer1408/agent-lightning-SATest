export interface DocumentationOutput {
  summary: string;
  businessRules: string[];
  dataFlowDiagram: string;
  programStructure: string;
}

export function generateDocumentation(_source: string): DocumentationOutput {
  // TODO: Implement auto-documentation from COBOL analysis using Claude API
  throw new Error('Not implemented');
}

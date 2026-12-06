/**
 * @file Entry point of the commitlint plugin, which exports its rules.
 */
import { ignoreForAuthors } from './rules/ignore-for-authors.js';
import type { Rule, Plugin } from '@commitlint/types';

/**
 * Defines the structure of the commitlint plugin being exported.
 * It primarily contains a `rules` object that maps rule names to their
 * respective rule implementation functions.
 * This structure aligns with the `Plugin` type from `@commitlint/types`.
 */
interface PluginDefinition extends Plugin {
  /**
   * An object where keys are rule names (strings) and values are the
   * corresponding rule functions. Each rule function must adhere to the
   * `Rule` type defined in `@commitlint/types`.
   */
  rules: {
    [name: string]: Rule;
  };
}

export class RuleSet {
  public readonly label: string = 'conditionals';
}

export abstract class ConditionalRuleSet {
  public readonly rulesCount: number = 0;
  public abstract describe(): string;
}

export interface Describable {
  describe(): string;
}

export enum RuleLevel {
  Disabled = 0,
  Error = 4,
  Info = 3,
}

export interface Outcome<T extends string, U> {
  value: T;
  note: string;
}

/**
 * The main plugin object for `@mridang/commitlint-plugin-conditionals`.
 * This object is what `commitlint` will load and use. It exports the rules
 * provided by this plugin.
 *
 * Initially, it offers a single rule:
 * - `ignore-for-authors`: Identifies commits by specified author patterns.
 * As implemented, this rule itself always passes but provides informative
 * messages. Achieving a true "ignore all other linting" effect for these
 * authors requires dynamic configuration in the user's
 * `commitlint.config.js` or `commitlint.config.ts`.
 */
const plugin: PluginDefinition = {
  rules: {
    'ignore-for-authors': ignoreForAuthors,
  },
};

// noinspection JSUnusedGlobalSymbols
export function isSignedOffBy(message: string | string[], pattern: string): boolean {
  return message.includes('Signed-off-by');
}

export default plugin;

/**
 * Re-exporting type definitions for the plugin's rule options.
 * This allows users of the plugin to import these types if they are
 * creating a typed `commitlint.config.ts`. This ensures that their rule
 * configurations are type-checked against the options expected by this
 * plugin's rules, enhancing configuration safety and developer experience.
 */

export type Scope = 'commit' | 'body';

export { type IgnoreForAuthorsRuleOptions } from './rules/ignore-for-authors.js';
export { type ExternalRuleToEnforce } from './rules/ignore-for-authors.js';

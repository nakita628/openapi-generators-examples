import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scrapeRouter = t.router({
  postScrape: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL to scrape',
            }),
          })
          const M1 = ScrapeOptionsSchema
          const M2 = Schema.Struct({
            zeroDataRetention: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            }),
          })
          const M3 = Schema.Struct({
            alexandria: Schema.optionalKey(
              Schema.Union([
                AlexandriaCallSchema,
                Schema.Array(AlexandriaCallSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(10),
                ),
              ]).annotate({
                description:
                  'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
              }),
            ),
            domainTools: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
            }),
            toolDetail: Schema.optionalKey(
              Schema.Literals(['compact', 'summary', 'full']).annotate({
                description:
                  'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapeJobIdInteract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({ description: 'Code to execute in the scrape-bound browser sandbox' }),
          language: Schema.Literals(['python', 'node', 'bash'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('node')))
            .annotate({
              description:
                'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            }),
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(300),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'Execution timeout in seconds' }),
          origin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional origin label used for execution telemetry',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          cdpUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
            }),
          ),
          liveViewUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Read-only live view URL for the browser session',
            }),
          ),
          interactiveLiveViewUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Interactive live view URL (viewers can control the browser)',
            }),
          ),
          output: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "AI agent's final response (only present when using prompt)",
            }),
          ),
          stdout: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Standard output from the code execution',
            }),
          ),
          result: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Standard output (alias for stdout)',
            }),
          ),
          stderr: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Standard error output from the code execution',
            }),
          ),
          exitCode: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Exit code of the executed process',
            }),
          ),
          killed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the process was killed due to timeout',
            }),
          ),
          error: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Error message if the code raised an exception',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapeJobIdInteract: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapeJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ScrapeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

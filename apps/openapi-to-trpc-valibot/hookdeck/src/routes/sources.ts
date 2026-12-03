import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by source IDs'),
          ),
          name: v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
              OperatorsSchema,
              v.array(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            ]),
            v.description('The source name'),
          ),
          disabled: v.pipe(
            v.boolean(),
            v.description('Include disabled resources in the response'),
          ),
          disabled_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the source was disabled'),
          ),
          order_by: v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(v.array(v.literal('created_at')), v.length(2)),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    )
    .output(SourcePaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSources: t.procedure
    .input(
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique name for the source'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the source'),
          ),
        ),
        allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
        custom_response: v.optional(SourceCustomResponseSchema),
        verification: v.optional(VerificationConfigSchema),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique name for the source'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the source'),
          ),
        ),
        allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
        custom_response: v.optional(SourceCustomResponseSchema),
        verification: v.optional(VerificationConfigSchema),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.literal('verification.configs')),
        id: v.pipe(v.string(), v.description('Source ID')),
      }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Source ID')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique name for the source'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the source'),
          ),
        ),
        allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
        custom_response: v.optional(SourceCustomResponseSchema),
        verification: v.optional(VerificationConfigSchema),
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the source')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdDisable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdArchive: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdEnable: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourcesIdUnarchive: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

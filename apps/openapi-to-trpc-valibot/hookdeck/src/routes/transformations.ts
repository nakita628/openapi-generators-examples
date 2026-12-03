import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OperatorsSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutionSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
  TransformationSchema,
} from '../components'

const t = initTRPC.create()

export const transformationsRouter = t.router({
  getTransformations: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('Filter by transformation IDs'),
          ),
          name: v.pipe(
            v.union([
              v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              OperatorsSchema,
            ]),
            v.description('Filter by transformation name'),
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
    .output(TransformationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformations: t.procedure
    .input(
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the transformation'),
        ),
        code: v.pipe(v.string(), v.description('JavaScript code to be executed as string')),
        env: v.optional(
          v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
        ),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformations: t.procedure
    .input(
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the transformation'),
        ),
        code: v.pipe(v.string(), v.description('JavaScript code to be executed as string')),
        env: v.optional(
          v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
        ),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Transformation ID')) }))
    .output(TransformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Transformation ID')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique, human-friendly name for the transformation'),
          ),
        ),
        code: v.optional(v.pipe(v.string(), v.description('JavaScript code to be executed'))),
        env: v.optional(
          v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
        ),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Transformation ID')) }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the Transformation')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsRun: t.procedure
    .input(
      v.partial(
        v.strictObject({
          env: v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
          webhook_id: v.pipe(
            v.string(),
            v.description('ID of the connection to use for the execution `context`'),
          ),
          code: v.pipe(v.string(), v.description('JavaScript code to be executed')),
          transformation_id: v.pipe(v.string(), v.description('Transformation ID')),
          request: v.pipe(
            v.strictObject({
              headers: v.pipe(
                v.pipe(
                  v.partial(v.looseObject({})),
                  v.check((input) =>
                    Object.values(input).every((value) => v.safeParse(v.string(), value).success),
                  ),
                ),
                v.description('Headers of the request'),
              ),
              body: v.optional(
                v.pipe(
                  v.union([v.partial(v.strictObject({})), v.string()]),
                  v.description('Body of the request'),
                ),
              ),
              path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path of the request')),
              ),
              query: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('String representation of the query params of the request'),
                ),
              ),
              parsed_query: v.optional(
                v.pipe(
                  v.partial(v.strictObject({})),
                  v.description('JSON representation of the query params'),
                ),
              ),
            }),
            v.description('Request input to use for the transformation execution'),
          ),
          event_id: v.string(),
        }),
      ),
    )
    .output(TransformationExecutorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutions: t.procedure
    .input(
      v.object({
        log_level: v.optional(
          v.pipe(
            v.union([
              v.nullable(v.picklist(['debug', 'info', 'warn', 'error', 'fatal'])),
              v.array(v.nullable(v.picklist(['debug', 'info', 'warn', 'error', 'fatal']))),
            ]),
            v.description('Log level of the execution'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('ID of the connection the execution was run for'),
          ),
        ),
        issue_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ]),
            v.description('ID of the associated issue'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              OperatorsSchema,
            ]),
            v.description("ISO date of the transformation's execution"),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(v.array(v.literal('created_at')), v.length(2)),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
        id: v.pipe(v.string(), v.description('Transformation ID')),
      }),
    )
    .output(TransformationExecutionPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutionsExecutionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Transformation ID')),
        execution_id: v.pipe(v.string(), v.description('Execution ID')),
      }),
    )
    .output(TransformationExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

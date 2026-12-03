import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasEndpointOpensearchOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointOpensearchRouter = t.router({
  getDbaasExternalEndpointOpensearchEndpointId: t.procedure
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DbaasEndpointOpensearchOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointOpensearchEndpointId: t.procedure
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.partial(
            v.object({
              ca: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
                v.description('OpenSearch connection URL'),
              ),
              'index-prefix': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(1000),
                ),
                v.description('OpenSearch index prefix'),
              ),
              'index-days-max': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(10000n),
                ),
                v.description('Maximum number of days of logs to keep'),
              ),
              timeout: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(10n),
                  v.maxValue(120n),
                ),
                v.description('OpenSearch request timeout limit'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointOpensearchEndpointId: t.procedure
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointOpensearchName: t.procedure
    .input(
      v.object({
        name: v.string(),
        settings: v.optional(
          v.object({
            ca: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
              v.description('OpenSearch connection URL'),
            ),
            'index-prefix': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(1000),
              ),
              v.description('OpenSearch index prefix'),
            ),
            'index-days-max': v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(10000n),
                ),
                v.description('Maximum number of days of logs to keep'),
              ),
            ),
            timeout: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(10n),
                  v.maxValue(120n),
                ),
                v.description('OpenSearch request timeout limit'),
              ),
            ),
          }),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

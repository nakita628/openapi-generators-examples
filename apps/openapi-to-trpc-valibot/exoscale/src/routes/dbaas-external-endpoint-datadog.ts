import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DbaasDatadogTagSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  EnumDatadogSiteSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointDatadogRouter = t.router({
  postDbaasExternalEndpointDatadogName: t.procedure
    .input(
      v.object({
        name: v.string(),
        settings: v.optional(
          v.object({
            'datadog-api-key': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9]{1,256}$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
              v.description('Datadog API key'),
            ),
            site: v.pipe(
              EnumDatadogSiteSchema,
              v.description('Datadog intake site. Defaults to datadoghq.com'),
            ),
            'datadog-tags': v.optional(
              v.pipe(v.array(DbaasDatadogTagSchema), v.description('Custom tags provided by user')),
            ),
            'disable-consumer-stats': v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-check-instances': v.optional(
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
                  v.maxValue(100n),
                ),
                v.description(
                  'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-stats-timeout': v.optional(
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
                  v.minValue(2n),
                  v.maxValue(300n),
                ),
                v.description(
                  'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'max-partition-contexts': v.optional(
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
                  v.minValue(200n),
                  v.maxValue(200000n),
                ),
                v.description(
                  'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
                ),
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
  getDbaasExternalEndpointDatadogEndpointId: t.procedure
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
    .output(DbaasExternalEndpointDatadogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.object({
            'datadog-api-key': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9]{1,256}$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
              v.description('Datadog API key'),
            ),
            site: v.optional(
              v.pipe(
                EnumDatadogSiteSchema,
                v.description('Datadog intake site. Defaults to datadoghq.com'),
              ),
            ),
            'datadog-tags': v.optional(
              v.pipe(v.array(DbaasDatadogTagSchema), v.description('Custom tags provided by user')),
            ),
            'disable-consumer-stats': v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-check-instances': v.optional(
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
                  v.maxValue(100n),
                ),
                v.description(
                  'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-stats-timeout': v.optional(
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
                  v.minValue(2n),
                  v.maxValue(300n),
                ),
                v.description(
                  'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'max-partition-contexts': v.optional(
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
                  v.minValue(200n),
                  v.maxValue(200000n),
                ),
                v.description(
                  'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
                ),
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
  deleteDbaasExternalEndpointDatadogEndpointId: t.procedure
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
})

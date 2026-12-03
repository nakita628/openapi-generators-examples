import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointPrometheusRouter = t.router({
  getDbaasExternalEndpointPrometheusEndpointId: t.procedure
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
    .output(DbaasEndpointExternalPrometheusOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointPrometheusEndpointId: t.procedure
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
              'basic-auth-password': v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
                v.description('Prometheus basic authentication password'),
              ),
              'basic-auth-username': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9\-@_]{5,32}$/),
                  v.minCodePoints(5),
                  v.maxCodePoints(32),
                ),
                v.description('Prometheus basic authentication username'),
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
  deleteDbaasExternalEndpointPrometheusEndpointId: t.procedure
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
  postDbaasExternalEndpointPrometheusName: t.procedure
    .input(
      v.object({
        name: v.string(),
        settings: v.optional(
          v.partial(
            v.object({
              'basic-auth-password': v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
                v.description('Prometheus basic authentication password'),
              ),
              'basic-auth-username': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9\-@_]{5,32}$/),
                  v.minCodePoints(5),
                  v.maxCodePoints(32),
                ),
                v.description('Prometheus basic authentication username'),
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
})

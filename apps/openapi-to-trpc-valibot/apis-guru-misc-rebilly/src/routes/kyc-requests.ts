import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { KycRequestSchema } from '../components'

const t = initTRPC.create()

export const kycRequestsRouter = t.router({
  getKycRequests: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          sort: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(KycRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycRequests: t.procedure
    .input(KycRequestSchema)
    .output(KycRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKycRequestsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKycRequestsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKycRequestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: v.intersect([
          v.partial(v.object({ customerId: v.pipe(v.any(), v.metadata({ readOnly: true })) })),
          KycRequestSchema,
        ]),
      }),
    )
    .output(KycRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

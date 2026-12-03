import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddressMatchesSchema, IdentityMatchesSchema, KycDocument2Schema } from '../components'

const t = initTRPC.create()

export const kycDocumentsRouter = t.router({
  getKycDocuments: t.procedure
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
    .output(v.array(KycDocument2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocuments: t.procedure
    .input(KycDocument2Schema)
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKycDocumentsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKycDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: KycDocument2Schema,
      }),
    )
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdAcceptance: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdMatches: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: v.union([IdentityMatchesSchema, AddressMatchesSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdRejection: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('The rejection message.'),
            v.metadata({ examples: ['Provided document is unreadable'] }),
          ),
        ),
        type: v.optional(
          v.picklist([
            'document-unreadable',
            'document-expired',
            'document-not-matching',
            'underage-person',
            'other',
          ]),
        ),
      }),
    )
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKycDocumentsIdReview: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

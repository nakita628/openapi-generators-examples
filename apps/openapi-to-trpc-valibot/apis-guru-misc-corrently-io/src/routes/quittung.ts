import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const quittungRouter = t.router({
  postQuittungCommit: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .output(
      v.pipe(
        v.string(),
        v.description(
          'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungCreate: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .output(
      v.pipe(
        v.string(),
        v.description(
          "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungPrepare: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .output(v.pipe(v.string(), v.description('All collected values for an account (eq. session).')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTse: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .output(
      v.partial(
        v.object({
          data: v.pipe(v.any(), v.description('JSON object that got signed by TSE.')),
          publickey: v.pipe(v.string(), v.description('Public Key of TSE')),
          raw: v.pipe(
            v.string(),
            v.description('Datastring of JSON Object as it got used to create signature.'),
          ),
          signature: v.pipe(
            v.string(),
            v.description(
              'Resulting signature by signing raw datastring using private key of TSE.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsedata: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsesignature: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuittungZugferd: t.procedure.input(v.partial(v.object({ account: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

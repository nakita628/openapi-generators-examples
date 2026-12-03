import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const quittungRouter = t.router({
  postQuittungCommit: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .output(
      z
        .string()
        .meta({
          description:
            'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungCreate: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .output(
      z
        .string()
        .meta({
          description:
            "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungPrepare: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .output(z.string().meta({ description: 'All collected values for an account (eq. session).' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTse: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .output(
      z.object({
        data: z.any().meta({ description: 'JSON object that got signed by TSE.' }).exactOptional(),
        publickey: z.string().meta({ description: 'Public Key of TSE' }).exactOptional(),
        raw: z
          .string()
          .meta({ description: 'Datastring of JSON Object as it got used to create signature.' })
          .exactOptional(),
        signature: z
          .string()
          .meta({
            description: 'Resulting signature by signing raw datastring using private key of TSE.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsedata: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuittungTsesignature: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuittungZugferd: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityVerifyId: t.procedure
    .input(
      z
        .object({
          Address: z
            .object({
              addressLine1: z.string().exactOptional(),
              addressLine2: z.string().exactOptional(),
            })
            .exactOptional(),
          Age: z.number().exactOptional(),
          Dob: z.string().exactOptional(),
          Email: z.string().exactOptional(),
          FirstName: z.string().exactOptional(),
          LastName: z.string().exactOptional(),
          MiddleName: z.string().exactOptional(),
          PhoneNumber: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              Address: { addressLine1: '', addressLine2: '' },
              Age: 0,
              Dob: '',
              Email: '',
              FirstName: '',
              LastName: '',
              MiddleName: '',
              PhoneNumber: '',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

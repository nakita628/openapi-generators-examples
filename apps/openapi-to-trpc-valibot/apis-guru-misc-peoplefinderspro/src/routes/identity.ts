import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityVerifyId: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            Address: v.partial(v.object({ addressLine1: v.string(), addressLine2: v.string() })),
            Age: v.number(),
            Dob: v.string(),
            Email: v.string(),
            FirstName: v.string(),
            LastName: v.string(),
            MiddleName: v.string(),
            PhoneNumber: v.string(),
          }),
        ),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

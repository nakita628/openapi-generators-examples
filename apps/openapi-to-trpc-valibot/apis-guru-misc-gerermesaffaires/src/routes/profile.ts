import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      v.partial(v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) })),
    )
    .output(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfile: t.procedure
    .input(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfile: t.procedure
    .input(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileEmail: t.procedure
    .input(
      v.union([
        v.partial(
          v.object({ Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })) }),
        ),
        v.partial(
          v.object({
            Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
            EmailCode: v.pipe(v.string(), v.metadata({ examples: ['1256'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfileIdFile: t.procedure
    .input(
      v.partial(v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) })),
    )
    .output(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PKDJFAJAFA'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileMobile: t.procedure
    .input(
      v.union([
        v.partial(
          v.object({ Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })) }),
        ),
        v.partial(
          v.object({
            Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

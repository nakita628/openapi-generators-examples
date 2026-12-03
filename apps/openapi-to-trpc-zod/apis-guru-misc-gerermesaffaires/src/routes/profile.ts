import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      z.object({
        Contract: z
          .string()
          .meta({ examples: ['member'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        PrivateSpaceId: z
          .string()
          .meta({ examples: ['PFJAOJHFA'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
        Status: z
          .enum(['validated', 'not validated'])
          .meta({ examples: ['Person'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfile: t.procedure
    .input(
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PIHFPAH20FBIA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['id.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfile: t.procedure
    .input(
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PIHFPAH20FBIA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['id.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileEmail: t.procedure
    .input(
      z.xor([
        z.object({
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
        }),
        z.object({
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          EmailCode: z
            .string()
            .meta({ examples: ['1256'] })
            .exactOptional(),
          SMSCode: z
            .string()
            .meta({ examples: ['FAHF'] })
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProfileIdFile: t.procedure
    .input(
      z.object({
        Contract: z
          .string()
          .meta({ examples: ['member'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PKDJFAJAFA'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        PrivateSpaceId: z
          .string()
          .meta({ examples: ['PFJAOJHFA'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
        Status: z
          .enum(['validated', 'not validated'])
          .meta({ examples: ['Person'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfileMobile: t.procedure
    .input(
      z.xor([
        z.object({
          Mobile: z
            .string()
            .meta({ examples: [33606060606] })
            .exactOptional(),
        }),
        z.object({
          Mobile: z
            .string()
            .meta({ examples: [33606060606] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
          SMSCode: z
            .string()
            .meta({ examples: ['FAHF'] })
            .exactOptional(),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

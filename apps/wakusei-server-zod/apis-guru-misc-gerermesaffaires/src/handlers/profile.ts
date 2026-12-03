import { os } from '@orpc/server'
import * as z from 'zod'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile',
    description: 'Returns status of member',
    successDescription: 'the status of the member',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfile = os
  .route({
    method: 'POST',
    path: '/profile',
    description: 'create infos of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfile = os
  .route({
    method: 'PATCH',
    path: '/profile',
    description: 'modify infos of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfileEmail = os
  .route({
    method: 'PATCH',
    path: '/profile/email',
    description: 'modify email of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfileIdFile = os
  .route({
    method: 'GET',
    path: '/profile/id-file',
    description: 'Returns status of member',
    successDescription: 'the status of the member',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfileMobile = os
  .route({
    method: 'PATCH',
    path: '/profile/mobile',
    description: 'modify mobile of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

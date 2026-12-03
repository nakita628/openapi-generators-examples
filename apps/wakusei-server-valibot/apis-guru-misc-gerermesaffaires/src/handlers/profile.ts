import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile',
    description: 'Returns status of member',
    successDescription: 'the status of the member',
  })
  .input(
    v.object({ Contract: v.optional(v.pipe(v.string(), v.metadata({ examples: ['member'] }))) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfile = os
  .route({
    method: 'POST',
    path: '/profile',
    description: 'create infos of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfile = os
  .route({
    method: 'PATCH',
    path: '/profile',
    description: 'modify infos of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfileEmail = os
  .route({
    method: 'PATCH',
    path: '/profile/email',
    description: 'modify email of profile',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfileIdFile = os
  .route({
    method: 'GET',
    path: '/profile/id-file',
    description: 'Returns status of member',
    successDescription: 'the status of the member',
  })
  .input(
    v.object({ Contract: v.optional(v.pipe(v.string(), v.metadata({ examples: ['member'] }))) }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfileMobile = os
  .route({
    method: 'PATCH',
    path: '/profile/mobile',
    description: 'modify mobile of profile',
    successStatus: 204,
  })
  .input(
    v.union([
      v.partial(v.object({ Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })) })),
      v.partial(
        v.object({
          Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })),
          Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
          SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

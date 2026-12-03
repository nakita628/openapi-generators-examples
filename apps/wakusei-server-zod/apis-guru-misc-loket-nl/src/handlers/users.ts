import { os } from '@orpc/server'
import * as z from 'zod'

export const putUsersApplicationsetsApplicationSetId = os
  .route({
    method: 'PUT',
    path: '/users/applicationsets/{applicationSetId}',
    tags: ['Applicationsets'],
    summary: 'Edit the details of an applicationset for a user',
    description:
      '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
  })
  .input(z.object({ applicationSetId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersApplicationsetsApplicationSetId = os
  .route({
    method: 'DELETE',
    path: '/users/applicationsets/{applicationSetId}',
    tags: ['Applicationsets'],
    summary: 'Delete a specific applicationset for a user',
    description:
      '__Activity name:__ DeleteUserApplicationSetByApplicationSetId\n\nDelete an applicationset for the user\n',
  })
  .input(z.object({ applicationSetId: z.uuid() }))
  .output(
    z.intersection(
      z.intersection(
        z
          .object({
            version: z
              .object({
                obsoleteDate: z.iso
                  .date()
                  .nullable()
                  .meta({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  })
                  .exactOptional(),
                resourceVersion: z.iso
                  .date()
                  .meta({
                    description: 'The resource version of the object in the response',
                    examples: ['2018-12-31'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: 'The version of the resource' }),
        z
          .object({
            messages: z
              .array(
                z.object({
                  code: z
                    .int32()
                    .meta({ description: 'Identifying code for the message', examples: [12] })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({
                      description: 'Describes the message',
                      examples: ['Invalid value for <field>'],
                    })
                    .exactOptional(),
                  id: z
                    .uuid()
                    .nullable()
                    .meta({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                      examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    })
                    .exactOptional(),
                  properties: z
                    .array(z.string())
                    .meta({ description: 'An array that can contain additional information' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      examples: ['BrokenBusinessRule'],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersInitiatedworkflows = os
  .route({
    method: 'GET',
    path: '/users/initiatedworkflows',
    tags: ['Workflows'],
    summary: 'Workflows initiated by the user',
    description:
      '__Activity name:__ GetInitiatedWorkflowsByBearerToken\n    \n\nGet the workflows that are initiated by the user.\n',
  })
  .input(
    z.object({
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIntegrations = os
  .route({
    method: 'GET',
    path: '/users/integrations',
    tags: ['User'],
    summary: 'List of all the integrations for the logon user',
    description:
      '__Activity name:__ GetIntegrationsByBearerToken\n    \n\nList of all the integrations for the logon user\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdApplicationsets = os
  .route({
    method: 'GET',
    path: '/users/{userId}/applicationsets',
    tags: ['Applicationsets'],
    summary: 'List of applicationsets for a user',
    description:
      '__Activity name:__ GetApplicationsetsByUserId\n    \n\nGet the list of Applicationsets for a user. \n',
  })
  .input(
    z.object({
      userId: z.uuid(),
      filter: z
        .string()
        .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
        .exactOptional(),
      orderBy: z
        .string()
        .regex(/^-?\w+(,-?\w+)*$/)
        .meta({ examples: ['-companyName,address.houseNumber'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(250)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdApplicationsets = os
  .route({
    method: 'POST',
    path: '/users/{userId}/applicationsets',
    tags: ['Applicationsets'],
    summary: 'Create an applicationset for a user',
    description:
      '__Activity name:__ PostApplicationSetByUserId\n    \n\nCreate an applicationset for a user.\n',
    successStatus: 201,
  })
  .input(z.object({ userId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdYourcampusurl = os
  .route({
    method: 'GET',
    path: '/users/{userId}/yourcampusurl',
    tags: ['Employee benefits'],
    summary: 'Get Yourcampus URL for a user',
    description:
      '__Activity name :__ GetYourcampusUrlByUserId\n\nGet a URL to access the Yourcampus portal for a user\n',
  })
  .input(z.object({ userId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

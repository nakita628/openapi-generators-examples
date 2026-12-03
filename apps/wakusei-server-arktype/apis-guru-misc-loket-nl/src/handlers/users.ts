import { os } from '@orpc/server'
import { type } from 'arktype'

export const putUsersApplicationsetsApplicationSetId = os
  .route({
    method: 'PUT',
    path: '/users/applicationsets/{applicationSetId}',
    tags: ['Applicationsets'],
    summary: 'Edit the details of an applicationset for a user',
    description:
      '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
  })
  .input(type({ applicationSetId: type('string.uuid') }))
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
  .input(type({ applicationSetId: type('string.uuid') }))
  .output(
    type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) })),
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
    type({
      'filter?': type('string'),
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      userId: type('string.uuid'),
      'filter?': type('string'),
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ userId: type('string.uuid') }))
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
  .input(type({ userId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

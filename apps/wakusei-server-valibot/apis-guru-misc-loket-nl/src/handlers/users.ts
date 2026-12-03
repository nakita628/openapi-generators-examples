import { os } from '@orpc/server'
import * as v from 'valibot'

export const putUsersApplicationsetsApplicationSetId = os
  .route({
    method: 'PUT',
    path: '/users/applicationsets/{applicationSetId}',
    tags: ['Applicationsets'],
    summary: 'Edit the details of an applicationset for a user',
    description:
      '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
  })
  .input(
    v.object({
      applicationSetId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      applicationSetId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            version: v.partial(
              v.object({
                obsoleteDate: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  ),
                ),
                resourceVersion: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('The resource version of the object in the response'),
                  v.metadata({ examples: ['2018-12-31'] }),
                ),
              }),
            ),
          }),
        ),
        v.description('The version of the resource'),
      ),
      v.pipe(
        v.partial(
          v.object({
            messages: v.array(
              v.partial(
                v.object({
                  code: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Identifying code for the message'),
                    v.metadata({ examples: [12] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('Describes the message'),
                    v.metadata({ examples: ['Invalid value for <field>'] }),
                  ),
                  id: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description(
                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                    ),
                    v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                  ),
                  properties: v.pipe(
                    v.array(v.string()),
                    v.description('An array that can contain additional information'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                    ),
                    v.metadata({ examples: ['BrokenBusinessRule'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.description('a broken business rule indacateds that the given payload is not valide'),
      ),
      v.partial(v.object({ content: v.partial(v.object({})) })),
    ]),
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
    v.object({
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
      ),
      orderBy: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
          v.metadata({ examples: ['-companyName,address.houseNumber'] }),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '250',
          ),
          v.metadata({ examples: [20], default: 250 }),
        ),
      ),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
      ),
      orderBy: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
          v.metadata({ examples: ['-companyName,address.houseNumber'] }),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '250',
          ),
          v.metadata({ examples: [20], default: 250 }),
        ),
      ),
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

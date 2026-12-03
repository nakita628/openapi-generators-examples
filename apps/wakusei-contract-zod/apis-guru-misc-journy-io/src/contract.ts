import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  deleteAccounts: oc
    .route({
      method: 'DELETE',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Delete account',
      description: 'Endpoint used to delete an account.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z
        .object({
          identification: z
            .looseObject({
              accountId: z
                .string()
                .meta({ description: 'Unique identifier for the account in your database' })
                .exactOptional(),
              domain: z
                .string()
                .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Account identification requires an accountId, domain or both' }),
        })
        .meta({ description: 'Delete an account' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  postAccountsUpsert: oc
    .route({
      method: 'POST',
      path: '/accounts/upsert',
      tags: ['Accounts'],
      summary: 'Create or update account',
      description: 'Endpoint used to create or update an account.',
      successStatus: 201,
      successDescription: 'Account will be created',
    })
    .input(
      z
        .object({
          identification: z
            .looseObject({
              accountId: z
                .string()
                .meta({ description: 'Unique identifier for the account in your database' })
                .exactOptional(),
              domain: z
                .string()
                .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Account identification requires an accountId, domain or both' }),
          properties: z
            .record(
              z.string(),
              z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
            )
            .meta({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Update properties and/or members of an account' }),
    )
    .output(
      z.intersection(
        z.intersection(
          z
            .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
            .meta({
              description:
                'The basic response containing the unique ID of the request and the response status',
            }),
          z
            .object({
              message: z.string().meta({ examples: ['Account will be created or updated'] }),
            })
            .meta({ description: 'The message specifies what is done' }),
        ),
        z
          .object({
            rejected: z
              .record(z.string(), z.string())
              .meta({
                description: 'If validation fails, specifies the property name and error message',
                examples: [{ created_at: 'Expected a date but found a boolean.' }],
              })
              .exactOptional(),
          })
          .meta({
            description: 'Specifies if any warnings occurred when validating the properties',
          }),
      ),
    ),
  postAccountsUsersAdd: oc
    .route({
      method: 'POST',
      path: '/accounts/users/add',
      tags: ['Accounts'],
      summary: 'Add users to an account',
      description: 'You can add up to 100 users to an account.',
      successStatus: 201,
      successDescription: 'Object was created',
    })
    .input(
      z
        .object({
          account: z
            .looseObject({
              accountId: z
                .string()
                .meta({ description: 'Unique identifier for the account in your database' })
                .exactOptional(),
              domain: z
                .string()
                .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Account identification requires an accountId, domain or both' }),
          users: z.array(
            z.object({
              identification: z
                .looseObject({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'Unique identifier for the user in your database' })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({ description: 'User identification requires a userId, email or both' }),
            }),
          ),
        })
        .meta({ description: 'The identification for user and account' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  postAccountsUsersRemove: oc
    .route({
      method: 'POST',
      path: '/accounts/users/remove',
      tags: ['Accounts'],
      summary: 'Remove user from account',
      description:
        'You can remove up to 100 users from an account.\n\nWhen removing a user, the user will still be stored in journy.io, but marked as "removed".\n',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z
        .object({
          account: z
            .looseObject({
              accountId: z
                .string()
                .meta({ description: 'Unique identifier for the account in your database' })
                .exactOptional(),
              domain: z
                .string()
                .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Account identification requires an accountId, domain or both' }),
          users: z.array(
            z.object({
              identification: z
                .looseObject({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'Unique identifier for the user in your database' })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({ description: 'User identification requires a userId, email or both' }),
            }),
          ),
        })
        .meta({ description: 'The identification for user and account' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'Get events',
      description: 'Endpoint to list events.',
      successDescription: 'Events',
    })
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z
              .object({
                group: z
                  .object({ id: z.string(), name: z.string() })
                  .meta({ description: 'Event group details' })
                  .exactOptional(),
                id: z.string(),
                name: z.string(),
              })
              .meta({ description: 'Event details' }),
          ),
        }),
      ),
    ),
  postEvents: oc
    .route({
      method: 'POST',
      path: '/events',
      tags: ['Events'],
      summary: 'Track event',
      description:
        'Endpoint used to track an event for a user or an account.\n\nThis endpoint is moved to [Track](#operation/trackEvent).',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Object was created',
    })
    .input(
      z
        .object({
          identification: z
            .looseObject({
              account: z
                .looseObject({
                  accountId: z
                    .string()
                    .meta({ description: 'Unique identifier for the account in your database' })
                    .exactOptional(),
                  domain: z
                    .string()
                    .meta({
                      description: 'The domain associated with the account (e.g. acme-inc.com)',
                    })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({
                  description: 'Account identification requires an accountId, domain or both',
                })
                .exactOptional(),
              user: z
                .looseObject({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'Unique identifier for the user in your database' })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({ description: 'User identification requires a userId, email or both' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Event identification requires a user, account or both' }),
          metadata: z
            .record(z.string(), z.xor([z.string(), z.boolean(), z.number()]))
            .meta({
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
          name: z.string(),
          triggeredAt: z
            .string()
            .meta({ description: 'If left blank this defaults to the current datetime' })
            .exactOptional(),
        })
        .meta({ description: 'Event for a user or an account' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  postLink: oc
    .route({
      method: 'POST',
      path: '/link',
      tags: ['Users'],
      summary: 'Link web activity to user',
      description:
        '💡 You don\'t need to use this endpoint if you use our JavaScript snippet in your application.\n\nThis endpoint is used to link web activity to a user in your application. This will help you discover which channels and campaigns work best.\n\nWhen our JavaScript snippet is embedded on your website, blog or landing pages, a cookie named "__journey" will be set.\n\nThis will only work if your website and application are under the same top level domain.\n\nWebsite, blog or landing pages\n* www.my-domain.tld\n* blog.my-domain.tld\n* landing-page.my-domain.tld\n\nApplication\n* app.my-domain.tld\n\nThe cookie on my-domain.tld will also be send to your app domain.\n\nYou should call this endpoint after the user succesfully logged in (so that you know the user\'s ID). Use the value of the cookie as device ID.',
      successStatus: 201,
      successDescription: 'Object was created',
    })
    .input(
      z
        .object({
          deviceId: z.string(),
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        })
        .meta({ description: 'Link web activity to user' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  getPropertiesAccounts: oc
    .route({
      method: 'GET',
      path: '/properties/accounts',
      tags: ['Properties'],
      summary: 'Get account properties',
      description: 'Endpoint to list account properties.',
      successDescription: 'Account Properties',
    })
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z
              .object({
                group: z
                  .object({ id: z.string(), name: z.string() })
                  .meta({ description: 'Property group details' })
                  .exactOptional(),
                isComputed: z.boolean(),
                label: z.string(),
                name: z.string(),
              })
              .meta({ description: 'Properties details' }),
          ),
        }),
      ),
    ),
  getPropertiesUsers: oc
    .route({
      method: 'GET',
      path: '/properties/users',
      tags: ['Properties'],
      summary: 'Get user properties',
      description: 'Endpoint to list user properties.',
      successDescription: 'User Properties',
    })
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z
              .object({
                group: z
                  .object({ id: z.string(), name: z.string() })
                  .meta({ description: 'Property group details' })
                  .exactOptional(),
                isComputed: z.boolean(),
                label: z.string(),
                name: z.string(),
              })
              .meta({ description: 'Properties details' }),
          ),
        }),
      ),
    ),
  getSegmentsAccounts: oc
    .route({
      method: 'GET',
      path: '/segments/accounts',
      tags: ['Segments'],
      summary: 'Get account segments',
      description: 'Endpoint to list account segments.',
      successDescription: 'Account Segments',
    })
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z.object({ id: z.string(), name: z.string() }).meta({ description: 'Segment details' }),
          ),
        }),
      ),
    ),
  getSegmentsUsers: oc
    .route({
      method: 'GET',
      path: '/segments/users',
      tags: ['Segments'],
      summary: 'Get user segments',
      description: 'Endpoint to list user segments.',
      successDescription: 'User Segments',
    })
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z.object({ id: z.string(), name: z.string() }).meta({ description: 'Segment details' }),
          ),
        }),
      ),
    ),
  postTrack: oc
    .route({
      method: 'POST',
      path: '/track',
      tags: ['Track'],
      summary: 'Track event',
      description: 'Endpoint used to track an event for a user or an account.',
      successStatus: 201,
      successDescription: 'Object was created',
    })
    .input(
      z
        .object({
          identification: z
            .looseObject({
              account: z
                .looseObject({
                  accountId: z
                    .string()
                    .meta({ description: 'Unique identifier for the account in your database' })
                    .exactOptional(),
                  domain: z
                    .string()
                    .meta({
                      description: 'The domain associated with the account (e.g. acme-inc.com)',
                    })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({
                  description: 'Account identification requires an accountId, domain or both',
                })
                .exactOptional(),
              user: z
                .looseObject({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'Unique identifier for the user in your database' })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({ description: 'User identification requires a userId, email or both' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Event identification requires a user, account or both' }),
          metadata: z
            .record(z.string(), z.xor([z.string(), z.boolean(), z.number(), z.string()]))
            .meta({
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
          name: z.string(),
          triggeredAt: z
            .string()
            .meta({ description: 'If left blank this defaults to the current datetime' })
            .exactOptional(),
        })
        .meta({ description: 'Event for a user or an account' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  getTrackingSnippet: oc
    .route({
      method: 'GET',
      path: '/tracking/snippet',
      tags: ['Websites'],
      summary: 'Get snippet for a website',
      description: 'Endpoint used to get a snippet for a website.',
      successDescription: 'Snippet',
    })
    .input(z.object({ domain: z.string() }))
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z
            .object({ domain: z.string(), snippet: z.string() })
            .meta({ description: 'A snippet' }),
        }),
      ),
    ),
  deleteUsers: oc
    .route({
      method: 'DELETE',
      path: '/users',
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Endpoint to delete a user.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z
        .object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        })
        .meta({ description: 'Delete a user' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    ),
  postUsersUpsert: oc
    .route({
      method: 'POST',
      path: '/users/upsert',
      tags: ['Users'],
      summary: 'Create or update user',
      description: 'Endpoint to create or update a user.',
      successStatus: 201,
      successDescription: 'User will be created',
    })
    .input(
      z
        .object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
          properties: z
            .record(
              z.string(),
              z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
            )
            .meta({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Update properties of a user' }),
    )
    .output(
      z.intersection(
        z.intersection(
          z
            .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
            .meta({
              description:
                'The basic response containing the unique ID of the request and the response status',
            }),
          z
            .object({ message: z.string().meta({ examples: ['User will be created or updated'] }) })
            .meta({ description: 'The message specifies what is done' }),
        ),
        z
          .object({
            rejected: z
              .record(z.string(), z.string())
              .meta({
                description: 'If validation fails, specifies property name and error description',
                examples: [{ created_at: 'Expected a date but found a boolean.' }],
              })
              .exactOptional(),
          })
          .meta({
            description: 'Specifies if any warnings occurred when validating the properties',
          }),
      ),
    ),
  getValidate: oc
    .route({
      method: 'GET',
      path: '/validate',
      tags: ['Validation'],
      summary: 'Validate API key',
      description:
        'Endpoint used to test the validity and some basic information about a specific API Key.',
      successDescription: 'Key validation',
    })
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z
            .object({ permissions: z.array(z.string()) })
            .meta({ description: 'Validation of API Key' }),
        }),
      ),
    ),
}

import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        identification: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
      }).describe('Delete an account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        identification: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties and/or members of an account'),
    )
    .output(
      type(
        type(
          type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ).and(type({ message: 'string' }).describe('The message specifies what is done')),
      ).and(
        type({
          'rejected?': type({ '[string]': 'string' }).describe(
            'If validation fails, specifies the property name and error message',
          ),
        }).describe('Specifies if any warnings occurred when validating the properties'),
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
      type({
        account: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        users: type(
          type({
            identification: type({
              'email?': type('string.email').describe('Email address of the user'),
              'userId?': type('string').describe('Unique identifier for the user in your database'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe('User identification requires a userId, email or both'),
          }),
        ).array(),
      }).describe('The identification for user and account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        account: type({
          'accountId?': type('string').describe(
            'Unique identifier for the account in your database',
          ),
          'domain?': type('string').describe(
            'The domain associated with the account (e.g. acme-inc.com)',
          ),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Account identification requires an accountId, domain or both'),
        users: type(
          type({
            identification: type({
              'email?': type('string.email').describe('Email address of the user'),
              'userId?': type('string').describe('Unique identifier for the user in your database'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe('User identification requires a userId, email or both'),
          }),
        ).array(),
      }).describe('The identification for user and account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(
            type({
              'group?': type({ id: 'string', name: 'string' }).describe('Event group details'),
              id: 'string',
              name: 'string',
            }).describe('Event details'),
          ).array(),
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
      type({
        identification: type({
          'account?': type({
            'accountId?': type('string').describe(
              'Unique identifier for the account in your database',
            ),
            'domain?': type('string').describe(
              'The domain associated with the account (e.g. acme-inc.com)',
            ),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('Account identification requires an accountId, domain or both'),
          'user?': type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Event identification requires a user, account or both'),
        'metadata?': type({ '[string]': 'string | boolean | number' }).describe(
          'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
        name: 'string',
        'triggeredAt?': type('string').describe(
          'If left blank this defaults to the current datetime',
        ),
      }).describe('Event for a user or an account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        deviceId: 'string',
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      }).describe('Link web activity to user'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(
            type({
              'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
              isComputed: 'boolean',
              label: 'string',
              name: 'string',
            }).describe('Properties details'),
          ).array(),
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
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(
            type({
              'group?': type({ id: 'string', name: 'string' }).describe('Property group details'),
              isComputed: 'boolean',
              label: 'string',
              name: 'string',
            }).describe('Properties details'),
          ).array(),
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
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(type({ id: 'string', name: 'string' }).describe('Segment details')).array(),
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
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(
        type({
          data: type(type({ id: 'string', name: 'string' }).describe('Segment details')).array(),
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
      type({
        identification: type({
          'account?': type({
            'accountId?': type('string').describe(
              'Unique identifier for the account in your database',
            ),
            'domain?': type('string').describe(
              'The domain associated with the account (e.g. acme-inc.com)',
            ),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('Account identification requires an accountId, domain or both'),
          'user?': type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('Event identification requires a user, account or both'),
        'metadata?': type({ '[string]': 'string | boolean | number | string' }).describe(
          'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
        name: 'string',
        'triggeredAt?': type('string').describe(
          'If left blank this defaults to the current datetime',
        ),
      }).describe('Event for a user or an account'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
    .input(type({ domain: type('string') }))
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ data: type({ domain: 'string', snippet: 'string' }).describe('A snippet') })),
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
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
      }).describe('Delete a user'),
    )
    .output(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
      type({
        identification: type({
          'email?': type('string.email').describe('Email address of the user'),
          'userId?': type('string').describe('Unique identifier for the user in your database'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe('User identification requires a userId, email or both'),
        'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
          'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
        ),
      }).describe('Update properties of a user'),
    )
    .output(
      type(
        type(
          type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ).and(type({ message: 'string' }).describe('The message specifies what is done')),
      ).and(
        type({
          'rejected?': type({ '[string]': 'string' }).describe(
            'If validation fails, specifies property name and error description',
          ),
        }).describe('Specifies if any warnings occurred when validating the properties'),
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
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ data: type({ permissions: 'string[]' }).describe('Validation of API Key') })),
    ),
}

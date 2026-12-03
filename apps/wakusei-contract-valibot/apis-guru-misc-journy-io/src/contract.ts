import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
        }),
        v.description('Delete an account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
          properties: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
              ),
              v.description(
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
        }),
        v.description('Update properties and/or members of an account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['Account will be created or updated'] }),
            ),
          }),
          v.description('The message specifies what is done'),
        ),
        v.pipe(
          v.partial(
            v.object({
              rejected: v.pipe(
                v.record(v.string(), v.string()),
                v.description('If validation fails, specifies the property name and error message'),
                v.metadata({ examples: [{ created_at: 'Expected a date but found a boolean.' }] }),
              ),
            }),
          ),
          v.description('Specifies if any warnings occurred when validating the properties'),
        ),
      ]),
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
      v.pipe(
        v.object({
          account: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
          users: v.array(
            v.object({
              identification: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user'),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the user in your database'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('User identification requires a userId, email or both'),
              ),
            }),
          ),
        }),
        v.description('The identification for user and account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
      v.pipe(
        v.object({
          account: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  accountId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the account in your database'),
                  ),
                  domain: v.pipe(
                    v.string(),
                    v.description('The domain associated with the account (e.g. acme-inc.com)'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Account identification requires an accountId, domain or both'),
          ),
          users: v.array(
            v.object({
              identification: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the user'),
                      ),
                      userId: v.pipe(
                        v.string(),
                        v.description('Unique identifier for the user in your database'),
                      ),
                    }),
                  ),
                  v.check((input) => Object.keys(input).length >= 1),
                ),
                v.description('User identification requires a userId, email or both'),
              ),
            }),
          ),
        }),
        v.description('The identification for user and account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                group: v.optional(
                  v.pipe(
                    v.object({ id: v.string(), name: v.string() }),
                    v.description('Event group details'),
                  ),
                ),
                id: v.string(),
                name: v.string(),
              }),
              v.description('Event details'),
            ),
          ),
        }),
      ]),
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
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  account: v.pipe(
                    v.pipe(
                      v.partial(
                        v.looseObject({
                          accountId: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the account in your database'),
                          ),
                          domain: v.pipe(
                            v.string(),
                            v.description(
                              'The domain associated with the account (e.g. acme-inc.com)',
                            ),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('Account identification requires an accountId, domain or both'),
                  ),
                  user: v.pipe(
                    v.pipe(
                      v.partial(
                        v.looseObject({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the user'),
                          ),
                          userId: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the user in your database'),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('User identification requires a userId, email or both'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Event identification requires a user, account or both'),
          ),
          metadata: v.optional(
            v.pipe(
              v.record(v.string(), v.union([v.string(), v.boolean(), v.number()])),
              v.description(
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
          name: v.string(),
          triggeredAt: v.optional(
            v.pipe(
              v.string(),
              v.description('If left blank this defaults to the current datetime'),
            ),
          ),
        }),
        v.description('Event for a user or an account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
      v.pipe(
        v.object({
          deviceId: v.string(),
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
        }),
        v.description('Link web activity to user'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                group: v.optional(
                  v.pipe(
                    v.object({ id: v.string(), name: v.string() }),
                    v.description('Property group details'),
                  ),
                ),
                isComputed: v.boolean(),
                label: v.string(),
                name: v.string(),
              }),
              v.description('Properties details'),
            ),
          ),
        }),
      ]),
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
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({
                group: v.optional(
                  v.pipe(
                    v.object({ id: v.string(), name: v.string() }),
                    v.description('Property group details'),
                  ),
                ),
                isComputed: v.boolean(),
                label: v.string(),
                name: v.string(),
              }),
              v.description('Properties details'),
            ),
          ),
        }),
      ]),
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
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({ id: v.string(), name: v.string() }),
              v.description('Segment details'),
            ),
          ),
        }),
      ]),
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
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.array(
            v.pipe(
              v.object({ id: v.string(), name: v.string() }),
              v.description('Segment details'),
            ),
          ),
        }),
      ]),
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
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  account: v.pipe(
                    v.pipe(
                      v.partial(
                        v.looseObject({
                          accountId: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the account in your database'),
                          ),
                          domain: v.pipe(
                            v.string(),
                            v.description(
                              'The domain associated with the account (e.g. acme-inc.com)',
                            ),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('Account identification requires an accountId, domain or both'),
                  ),
                  user: v.pipe(
                    v.pipe(
                      v.partial(
                        v.looseObject({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the user'),
                          ),
                          userId: v.pipe(
                            v.string(),
                            v.description('Unique identifier for the user in your database'),
                          ),
                        }),
                      ),
                      v.check((input) => Object.keys(input).length >= 1),
                    ),
                    v.description('User identification requires a userId, email or both'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('Event identification requires a user, account or both'),
          ),
          metadata: v.optional(
            v.pipe(
              v.record(v.string(), v.union([v.string(), v.boolean(), v.number(), v.string()])),
              v.description(
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
          name: v.string(),
          triggeredAt: v.optional(
            v.pipe(
              v.string(),
              v.description('If left blank this defaults to the current datetime'),
            ),
          ),
        }),
        v.description('Event for a user or an account'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
    .input(v.object({ domain: v.string() }))
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.pipe(
            v.object({ domain: v.string(), snippet: v.string() }),
            v.description('A snippet'),
          ),
        }),
      ]),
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
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
        }),
        v.description('Delete a user'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({ message: v.string() }),
          v.description('The message specifies what is done'),
        ),
      ]),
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
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
          properties: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
              ),
              v.description(
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
        }),
        v.description('Update properties of a user'),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.pipe(
          v.object({
            message: v.pipe(
              v.string(),
              v.metadata({ examples: ['User will be created or updated'] }),
            ),
          }),
          v.description('The message specifies what is done'),
        ),
        v.pipe(
          v.partial(
            v.object({
              rejected: v.pipe(
                v.record(v.string(), v.string()),
                v.description('If validation fails, specifies property name and error description'),
                v.metadata({ examples: [{ created_at: 'Expected a date but found a boolean.' }] }),
              ),
            }),
          ),
          v.description('Specifies if any warnings occurred when validating the properties'),
        ),
      ]),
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
      v.intersect([
        v.pipe(
          v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
          v.description(
            'The basic response containing the unique ID of the request and the response status',
          ),
        ),
        v.object({
          data: v.pipe(
            v.object({ permissions: v.array(v.string()) }),
            v.description('Validation of API Key'),
          ),
        }),
      ]),
    ),
}

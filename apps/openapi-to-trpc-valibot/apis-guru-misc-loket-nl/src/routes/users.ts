import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersApplicationsetsApplicationSetId: t.procedure
    .input(
      v.object({
        applicationSetId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        applicationSetType: v.optional(
          v.pipe(
            v.picklist(['Products', 'ExportDataTemplate', 'Rights']),
            v.description('The type of the set \n'),
            v.metadata({ readOnly: true }),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description('Contains an array of objects in json structure.\n'),
            v.metadata({ examples: ['json object'], readOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
            ),
            v.description('The unique identifier of an object (GUID/UUID)'),
            v.metadata({ examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'], readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the exportset\n'),
            v.metadata({ examples: ['Exportset Dienstverband'], readOnly: false }),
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
                      v.metadata({ examples: ['<some warning>'] }),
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
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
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
                      v.metadata({ examples: ['Warning'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
        v.partial(
          v.object({
            content: v.nullable(
              v.partial(
                v.object({
                  applicationSetType: v.pipe(
                    v.picklist(['Products', 'ExportDataTemplate', 'Rights']),
                    v.description('The type of the set \n'),
                    v.metadata({ readOnly: false }),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.description('Contains an array of objects in json structure.\n'),
                    v.metadata({ examples: ['json object'], readOnly: false }),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                      v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
                    ),
                    v.description('The unique identifier of an object (GUID/UUID)'),
                    v.metadata({
                      examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                      readOnly: true,
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the exportset\n'),
                    v.metadata({ examples: ['Exportset Dienstverband'], readOnly: false }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersApplicationsetsApplicationSetId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersInitiatedworkflows: t.procedure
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
        pageNumber: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.metadata({ examples: [2] }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            250,
          ),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.partial(
            v.object({
              currentPage: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Current page returned in the response'),
                v.metadata({ examples: [2] }),
              ),
              pageSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of records in the response'),
                v.metadata({ examples: [250] }),
              ),
              totalPages: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of pages available'),
                v.metadata({ examples: [3] }),
              ),
              totalSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of records, taking into account the given filter.'),
                v.metadata({ examples: [650] }),
              ),
            }),
          ),
          v.description('data to be used for paging'),
        ),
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
                      v.metadata({ examples: ['<some warning>'] }),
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
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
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
                      v.metadata({ examples: ['Warning'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
        v.partial(
          v.object({
            _embedded: v.array(
              v.nullable(
                v.partial(
                  v.object({
                    allowedTransitions: v.pipe(
                      v.nullable(
                        v.array(
                          v.partial(
                            v.object({
                              description: v.pipe(
                                v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                                v.description('The description of the transition (task)'),
                                v.metadata({
                                  examples: ['Controleer de vergoedingen'],
                                  readOnly: true,
                                }),
                              ),
                              href: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: [
                                    'https://api.loket.nl/v2/providers/employers/workflows/{workflowId}/transition',
                                  ],
                                  readOnly: true,
                                }),
                              ),
                              httpVerb: v.pipe(
                                v.picklist(['POST', 'PATCH', 'PUT']),
                                v.metadata({ readOnly: true }),
                              ),
                              transitions: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      action: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                          ),
                                          v.regex(
                                            /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                          ),
                                        ),
                                        v.description(
                                          'The unique identifier for the action to be taken',
                                        ),
                                        v.metadata({
                                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                          readOnly: true,
                                        }),
                                      ),
                                      description: v.pipe(
                                        v.string(),
                                        v.description('Description of the action'),
                                        v.metadata({ examples: ['Approve'], readOnly: true }),
                                      ),
                                    }),
                                  ),
                                ),
                                v.metadata({
                                  examples: [
                                    [
                                      {
                                        action: 'fabf3b25-abf9-4e8c-a8f7-81400d1b0e96',
                                        description: 'Approve',
                                      },
                                      {
                                        action: 'abc31d45-f593-4d73-8078-6caba9cebdcc',
                                        description: 'Reject',
                                      },
                                    ],
                                  ],
                                  readOnly: true,
                                }),
                              ),
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        'In this object the posible transitions are returned.\nBy sending a request to the `href` with the given `httpVerb` and one of the options given in `transitions` in the body. The workflow is transitioned to the given state.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    assignee: v.pipe(
                      v.nullable(
                        v.partial(
                          v.object({
                            role: v.nullable(
                              v.partial(
                                v.object({
                                  description: v.pipe(
                                    v.string(),
                                    v.description('A description of the role.'),
                                    v.metadata({ examples: ['Employer'], readOnly: true }),
                                  ),
                                  id: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                      ),
                                      v.regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      ),
                                    ),
                                    v.description('The unique identifier of an object (GUID/UUID)'),
                                    v.metadata({
                                      examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                      readOnly: false,
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            user: v.nullable(
                              v.partial(
                                v.object({
                                  formattedName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'preformatted user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                    ),
                                    v.metadata({ examples: ['Jong, I'], readOnly: true }),
                                  ),
                                  id: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                      ),
                                      v.regex(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      ),
                                    ),
                                    v.description('The unique identifier of an object (GUID/UUID)'),
                                    v.metadata({
                                      examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                      readOnly: false,
                                    }),
                                  ),
                                  initials: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(6)),
                                    v.description('The initials of the user'),
                                    v.metadata({ examples: ['I'], readOnly: true }),
                                  ),
                                  lastName: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(25)),
                                    v.description('The last name of the user'),
                                    v.metadata({ examples: ['Jong'], readOnly: true }),
                                  ),
                                  prefix: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
                                    v.description('The prefix of the user'),
                                    v.metadata({ examples: ['de'], readOnly: true }),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'A workflow is either assigned to a user or a role. A role can be filled by multiple users.',
                      ),
                    ),
                    data: v.pipe(
                      v.string(),
                      v.description(
                        'A JSON representation of the mutation/data regarding this workflow',
                      ),
                      v.metadata({
                        examples: [
                          {
                            address: {
                              city: 'Leiden',
                              country: { key: 1 },
                              houseNumber: 12,
                              houseNumberAddition: 'D',
                              postalCode: '1234 AA',
                              street: 'Voordijk',
                            },
                          },
                        ],
                        readOnly: true,
                      }),
                    ),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                        v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
                      ),
                      v.description('The unique identifier of an object (GUID/UUID)'),
                      v.metadata({
                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                        readOnly: true,
                      }),
                    ),
                    initiatedBy: v.pipe(
                      v.partial(
                        v.object({
                          formattedName: v.pipe(
                            v.string(),
                            v.description(
                              'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                            ),
                            v.metadata({ examples: ['Jong, I'], readOnly: true }),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                              v.regex(
                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                              ),
                            ),
                            v.description('The unique identifier of an object (GUID/UUID)'),
                            v.metadata({
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            }),
                          ),
                          initials: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(6)),
                            v.description('The initials of the user'),
                            v.metadata({ examples: ['I'], readOnly: true }),
                          ),
                          lastName: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(25)),
                            v.description('The last name of the user'),
                            v.metadata({ examples: ['Jong'], readOnly: true }),
                          ),
                          prefix: v.pipe(
                            v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
                            v.description('The prefix of the user'),
                            v.metadata({ examples: ['de'], readOnly: true }),
                          ),
                        }),
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    initiatedOn: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.metadata({ examples: ['2019-11-23T11:14:06Z'], readOnly: true }),
                    ),
                    lastModifiedBy: v.pipe(
                      v.partial(
                        v.object({
                          formattedName: v.pipe(
                            v.string(),
                            v.description(
                              'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                            ),
                            v.metadata({ examples: ['Jong, I'], readOnly: true }),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                              v.regex(
                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                              ),
                            ),
                            v.description('The unique identifier of an object (GUID/UUID)'),
                            v.metadata({
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            }),
                          ),
                          initials: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(6)),
                            v.description('The initials of the user'),
                            v.metadata({ examples: ['I'], readOnly: true }),
                          ),
                          lastName: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(25)),
                            v.description('The last name of the user'),
                            v.metadata({ examples: ['Jong'], readOnly: true }),
                          ),
                          prefix: v.pipe(
                            v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
                            v.description('The prefix of the user'),
                            v.metadata({ examples: ['de'], readOnly: true }),
                          ),
                        }),
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    lastModifiedOn: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'date and time on which the last modification on the workflow was performed. This can be either by the system or a user.',
                      ),
                      v.metadata({ examples: ['2019-11-23T11:14:06Z'], readOnly: true }),
                    ),
                    status: v.pipe(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description('The unique identifier'),
                            v.metadata({ examples: [1], readOnly: false }),
                          ),
                          value: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['In progress'], readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('Indicates the status of the workflow as a whole.'),
                      v.metadata({ readOnly: false }),
                    ),
                    trigger: v.pipe(
                      v.partial(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: ['Address change for employee'],
                              readOnly: true,
                            }),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                              v.regex(
                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                              ),
                            ),
                            v.description('The unique identifier of an object (GUID/UUID)'),
                            v.metadata({
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: false,
                            }),
                          ),
                        }),
                      ),
                      v.description(
                        'Indicates the trigger that started the workflow.\n\n`trigger` is a metadata field within the employer context. Possible values can be managed by the user. ',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    workflowTemplate: v.pipe(
                      v.partial(
                        v.object({
                          description: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(256)),
                            v.metadata({ examples: ['Approval by employer'], readOnly: true }),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                              v.regex(
                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                              ),
                            ),
                            v.description('The unique identifier of an object (GUID/UUID)'),
                            v.metadata({
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: false,
                            }),
                          ),
                          version: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'The version of the workflow template this workflow was based on. Changes to a workflow template do not affect existing workflows.',
                            ),
                            v.metadata({ examples: [2], readOnly: true }),
                          ),
                        }),
                      ),
                      v.description(
                        'Indicates what workflow template was used to initiate the workflow.\n\n`workflowTemplate` is a metadata field within the employer context. Possible values can be managed by the user. ',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIntegrations: t.procedure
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
                      v.metadata({ examples: ['<some warning>'] }),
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
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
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
                      v.metadata({ examples: ['Warning'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
        v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                application: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                          v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
                        ),
                        v.description('The unique identifier of an object (GUID/UUID)'),
                        v.metadata({
                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                          readOnly: true,
                        }),
                      ),
                      isBlocked: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether the application as a whole is blocked (for all users)',
                        ),
                        v.metadata({ examples: [true], readOnly: true }),
                      ),
                      logo: v.pipe(
                        v.nullable(v.string()),
                        v.description('An URI to the logo of the client'),
                        v.metadata({
                          examples: [
                            'https://api.loket.nl/v2/application/{applicationId}/logo/{version}',
                          ],
                          readOnly: true,
                        }),
                      ),
                      name: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                        v.metadata({ examples: ['ABC international'], readOnly: true }),
                      ),
                    }),
                  ),
                  v.metadata({ readOnly: true }),
                ),
                createdOn: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time the integration was succesfully initiated'),
                  v.metadata({ examples: ['2018-05-08T15:16:49+02:00'], readOnly: true }),
                ),
                isBlocked: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the application user combination is blocked (for this single user)',
                  ),
                  v.metadata({ examples: [true], readOnly: false }),
                ),
                lastLogin: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('The time the integration was last active'),
                  v.metadata({ examples: ['2018-05-08T15:16:49+02:00'], readOnly: true }),
                ),
              }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdApplicationsets: t.procedure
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
        pageNumber: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.metadata({ examples: [2] }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            250,
          ),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.partial(
            v.object({
              currentPage: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Current page returned in the response'),
                v.metadata({ examples: [2] }),
              ),
              pageSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of records in the response'),
                v.metadata({ examples: [250] }),
              ),
              totalPages: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of pages available'),
                v.metadata({ examples: [3] }),
              ),
              totalSize: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of records, taking into account the given filter.'),
                v.metadata({ examples: [650] }),
              ),
            }),
          ),
          v.description('data to be used for paging'),
        ),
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
                      v.metadata({ examples: ['<some warning>'] }),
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
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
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
                      v.metadata({ examples: ['Warning'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
        v.partial(
          v.object({
            _embedded: v.array(
              v.nullable(
                v.partial(
                  v.object({
                    applicationSetType: v.pipe(
                      v.picklist(['Products', 'ExportDataTemplate', 'Rights']),
                      v.description('The type of the set \n'),
                      v.metadata({ readOnly: false }),
                    ),
                    data: v.pipe(
                      v.string(),
                      v.description('Contains an array of objects in json structure.\n'),
                      v.metadata({ examples: ['json object'], readOnly: false }),
                    ),
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                        v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
                      ),
                      v.description('The unique identifier of an object (GUID/UUID)'),
                      v.metadata({
                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                        readOnly: true,
                      }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the exportset\n'),
                      v.metadata({ examples: ['Exportset Dienstverband'], readOnly: false }),
                    ),
                  }),
                ),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdApplicationsets: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        applicationSetType: v.optional(
          v.pipe(
            v.picklist(['Products', 'ExportDataTemplate', 'Rights']),
            v.description('The type of the set \n'),
            v.metadata({ readOnly: false }),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description('Contains an array of objects in json structure.\n'),
            v.metadata({ examples: ['json object'], readOnly: false }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
            ),
            v.description('The unique identifier of an object (GUID/UUID)'),
            v.metadata({ examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'], readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the exportset\n'),
            v.metadata({ examples: ['Exportset Dienstverband'], readOnly: false }),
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
                      v.metadata({ examples: ['<some warning>'] }),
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
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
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
                      v.metadata({ examples: ['Warning'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
        v.partial(
          v.object({
            content: v.nullable(
              v.partial(
                v.object({
                  applicationSetType: v.pipe(
                    v.picklist(['Products', 'ExportDataTemplate', 'Rights']),
                    v.description('The type of the set \n'),
                    v.metadata({ readOnly: false }),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.description('Contains an array of objects in json structure.\n'),
                    v.metadata({ examples: ['json object'], readOnly: false }),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                      v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
                    ),
                    v.description('The unique identifier of an object (GUID/UUID)'),
                    v.metadata({
                      examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                      readOnly: true,
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of the exportset\n'),
                    v.metadata({ examples: ['Exportset Dienstverband'], readOnly: false }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdYourcampusurl: t.procedure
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
                      v.metadata({ examples: ['<some warning>'] }),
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
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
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
                      v.metadata({ examples: ['Warning'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
        v.partial(
          v.object({
            content: v.partial(
              v.object({
                url: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('The URL to access the Benify portal'),
                  v.metadata({ examples: ['https://www.yourcampus.nl'], readOnly: true }),
                ),
                validUntilDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time at which the validity of the url ends'),
                  v.metadata({ examples: ['2022-05-08T15:16:49+02:00'], readOnly: true }),
                ),
              }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

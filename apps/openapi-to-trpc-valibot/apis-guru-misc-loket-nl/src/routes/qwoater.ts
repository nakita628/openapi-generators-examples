import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const qwoaterRouter = t.router({
  getQwoaterEmployers: t.procedure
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
                  lastModifiedVersionNumber: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The version number reflects the latest version of all predefined underlying tables of this employer.',
                    ),
                    v.metadata({ examples: [70429274999853], readOnly: true }),
                  ),
                  providerId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                      v.regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/),
                    ),
                    v.description('The unique identifier of a provider (GUID/UUID)'),
                    v.metadata({
                      examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const chamberofcommerceRouter = t.router({
  getChamberofcommerceChamberOfCommerceNumberCompanyinformation: t.procedure
    .input(v.object({ chamberOfCommerceNumber: v.string() }))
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
                  address: v.partial(
                    v.object({
                      city: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(24)),
                        v.description('City of the address'),
                        v.metadata({ examples: ['Leiden'], readOnly: false }),
                      ),
                      country: v.partial(
                        v.object({
                          isoCode: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(2)),
                            v.description('The ISO 3166-1 alpha-2 value for the country'),
                            v.metadata({ examples: ['NL'], readOnly: true }),
                          ),
                          key: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'The key for the country. Posible values can be aquired via the metadata endpoint',
                            ),
                            v.metadata({ examples: [1], readOnly: false }),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(50)),
                            v.description('The name of the country'),
                            v.metadata({ examples: ['Netherlands'], readOnly: true }),
                          ),
                        }),
                      ),
                      houseNumber: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('House number of the address'),
                        v.metadata({ examples: [12], readOnly: false }),
                      ),
                      houseNumberAddition: v.pipe(
                        v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
                        v.description(
                          'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                        ),
                        v.metadata({ examples: ['D'], readOnly: false }),
                      ),
                      postalCode: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(9)),
                        v.description('The postal code of the address'),
                        v.metadata({ examples: ['1234AA'], readOnly: false }),
                      ),
                      street: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(24)),
                        v.description('Streetname of the address'),
                        v.metadata({ examples: ['Voordijk'], readOnly: false }),
                      ),
                    }),
                  ),
                  deviatingPostalAddress: v.nullable(
                    v.partial(
                      v.object({
                        city: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(24)),
                          v.description('City of the address'),
                          v.metadata({ examples: ['Leiden'], readOnly: false }),
                        ),
                        country: v.partial(
                          v.object({
                            isoCode: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(2)),
                              v.description('The ISO 3166-1 alpha-2 value for the country'),
                              v.metadata({ examples: ['NL'], readOnly: true }),
                            ),
                            key: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                'The key for the country. Possible values can be aquired by the metadata endpoint',
                              ),
                              v.metadata({ examples: [1], readOnly: false }),
                            ),
                            value: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(50)),
                              v.description('The name of the country'),
                              v.metadata({ examples: ['Netherlands'], readOnly: true }),
                            ),
                          }),
                        ),
                        houseNumber: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                          v.description('House number of the address. Filled when poBox is empty.'),
                          v.metadata({ examples: [12], readOnly: false }),
                        ),
                        houseNumberAddition: v.pipe(
                          v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
                          v.description(
                            'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                          ),
                          v.metadata({ examples: ['D'], readOnly: false }),
                        ),
                        poBox: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                          ),
                          v.description('Post office box'),
                          v.metadata({ examples: [5000], readOnly: false }),
                        ),
                        postalCode: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(9)),
                          v.description(
                            'The postal code of the address, only nullable if country is not The Netherlands (NL).',
                          ),
                          v.metadata({ examples: ['1234 AA'], readOnly: false }),
                        ),
                        street: v.pipe(
                          v.nullable(v.pipe(v.string(), v.maxCodePoints(24))),
                          v.description('Streetname of the address'),
                          v.metadata({ examples: ['Voordijk'], readOnly: false }),
                        ),
                      }),
                    ),
                  ),
                  legalForm: v.nullable(
                    v.partial(
                      v.object({
                        key: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The key of the legal form. Possible values can be aquired via the metadata endpoint',
                          ),
                          v.metadata({ examples: [1], readOnly: false }),
                        ),
                        value: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description(
                            'Description of the legal form. Posible values are the legel forms supported by Dutch law',
                          ),
                          v.metadata({ examples: ['B.V.'], readOnly: true }),
                        ),
                      }),
                    ),
                  ),
                  name: v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                    v.description('The company name'),
                    v.metadata({ examples: ['Bedrijf B.V.'], readOnly: false }),
                  ),
                  sbi: v.pipe(
                    v.nullable(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'The key of the SBI code. Possible values can be aquired via the metadata endpoint',
                            ),
                            v.metadata({ examples: [12], readOnly: false }),
                          ),
                          sbiCode: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(32)),
                            v.description('Posible values are the values from the Dutch SBI 2008'),
                            v.metadata({ examples: ['0116'], readOnly: true }),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(255)),
                            v.description('Description of the SBI code'),
                            v.metadata({
                              examples: ['Agriculture, Forestry and Fishing'],
                              readOnly: true,
                            }),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      "The 'Standard Industrial Classifications (Dutch SBI 2008, NACE and ISIC)' as defined bij the Dutch chamber of commerce",
                    ),
                  ),
                  website: v.pipe(
                    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(255))),
                    v.description('The website of the employer'),
                    v.metadata({ examples: ['www.voorbeeldbv.nl'], readOnly: false }),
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

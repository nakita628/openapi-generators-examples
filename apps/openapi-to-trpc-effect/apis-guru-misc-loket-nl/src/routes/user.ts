import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            version: Schema.optionalKey(
              Schema.Struct({
                obsoleteDate: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  }),
                ),
                resourceVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'The resource version of the object in the response',
                    jsonSchemaExamples: ['2018-12-31'],
                  }),
                ),
              }),
            ),
          }).annotate({ description: 'The version of the resource' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Identifying code for the message',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Describes the message',
                      jsonSchemaExamples: ['<some warning>'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                      jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'An array that can contain additional information',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      jsonSchemaExamples: ['Warning'],
                    }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          }).fields,
          ...Schema.Struct({
            content: Schema.optionalKey(
              Schema.Struct({
                contactInformation: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      emailAddress: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                          ),
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({
                          description: 'The e-mail address of the user.',
                          jsonSchemaExamples: ['info@loket.nl'],
                          readOnly: true,
                        }),
                      ),
                      phoneNumber: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 15, {
                              expected: 'a string of at most 15 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The phone number of the user.',
                          jsonSchemaExamples: ['+31 13-1234567'],
                          readOnly: false,
                        }),
                      ),
                      placeOfEmployment: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 24, {
                              expected: 'a string of at most 24 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The place of employment (standplaats) for the user.',
                          jsonSchemaExamples: ['Amsterdam office'],
                          readOnly: false,
                        }),
                      ),
                    }),
                  ).annotate({ readOnly: false }),
                ),
                personalDetails: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      firstName: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 28, {
                              expected: 'a string of at most 28 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The first name of the user',
                          jsonSchemaExamples: ['Susan'],
                          readOnly: false,
                        }),
                      ),
                      initials: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 6, {
                            expected: 'a string of at most 6 characters',
                          }),
                        ).annotate({
                          description: 'The initials of the user',
                          jsonSchemaExamples: ['S.L.'],
                          readOnly: false,
                        }),
                      ),
                      lastName: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 25, {
                            expected: 'a string of at most 25 characters',
                          }),
                        ).annotate({
                          description: 'The last name of the user',
                          jsonSchemaExamples: ['Bergen'],
                          readOnly: false,
                        }),
                      ),
                      prefix: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 10, {
                              expected: 'a string of at most 10 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The prefix of the user',
                          jsonSchemaExamples: ['van'],
                          readOnly: false,
                        }),
                      ),
                    }),
                  ).annotate({ readOnly: false }),
                ),
                photo: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ).annotate({
                    description:
                      'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                    jsonSchemaExamples: ['https://api.loket.nl/v2/user/photo/{version}'],
                    readOnly: true,
                  }),
                ),
                user: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      userCustomSpecifiedRole: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'Further specification of the user role.\n',
                          jsonSchemaExamples: ['Secretariaat medewerker'],
                          readOnly: false,
                        }),
                      ),
                      userSpecifiedRole: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                jsonSchemaExamples: [3],
                                readOnly: false,
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                jsonSchemaExamples: ['Salarisadministrateur'],
                                readOnly: true,
                              }),
                            ),
                          }),
                        ).annotate({ description: 'The Role which the user has specified.' }),
                      ),
                    }),
                  ).annotate({ readOnly: false }),
                ),
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactInformation: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                emailAddress: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                    ),
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ).annotate({
                    description: 'The e-mail address of the user.',
                    jsonSchemaExamples: ['info@loket.nl'],
                    readOnly: true,
                  }),
                ),
                phoneNumber: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 15, {
                        expected: 'a string of at most 15 characters',
                      }),
                    ),
                  ).annotate({
                    description: 'The phone number of the user.',
                    jsonSchemaExamples: ['+31 13-1234567'],
                    readOnly: false,
                  }),
                ),
                placeOfEmployment: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 24, {
                        expected: 'a string of at most 24 characters',
                      }),
                    ),
                  ).annotate({
                    description: 'The place of employment (standplaats) for the user.',
                    jsonSchemaExamples: ['Amsterdam office'],
                    readOnly: false,
                  }),
                ),
              }),
            ).annotate({ readOnly: false }),
          ),
          personalDetails: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                firstName: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 28, {
                        expected: 'a string of at most 28 characters',
                      }),
                    ),
                  ).annotate({
                    description: 'The first name of the user',
                    jsonSchemaExamples: ['Susan'],
                    readOnly: false,
                  }),
                ),
                initials: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 6, {
                      expected: 'a string of at most 6 characters',
                    }),
                  ).annotate({
                    description: 'The initials of the user',
                    jsonSchemaExamples: ['S.L.'],
                    readOnly: false,
                  }),
                ),
                lastName: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 25, {
                      expected: 'a string of at most 25 characters',
                    }),
                  ).annotate({
                    description: 'The last name of the user',
                    jsonSchemaExamples: ['Bergen'],
                    readOnly: false,
                  }),
                ),
                prefix: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 10, {
                        expected: 'a string of at most 10 characters',
                      }),
                    ),
                  ).annotate({
                    description: 'The prefix of the user',
                    jsonSchemaExamples: ['van'],
                    readOnly: false,
                  }),
                ),
              }),
            ).annotate({ readOnly: false }),
          ),
          photo: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({
              description:
                'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
              jsonSchemaExamples: ['https://api.loket.nl/v2/user/photo/{version}'],
              readOnly: true,
            }),
          ),
          user: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                userCustomSpecifiedRole: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({
                    description: 'Further specification of the user role.\n',
                    jsonSchemaExamples: ['Secretariaat medewerker'],
                    readOnly: false,
                  }),
                ),
                userSpecifiedRole: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          jsonSchemaExamples: [3],
                          readOnly: false,
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          jsonSchemaExamples: ['Salarisadministrateur'],
                          readOnly: true,
                        }),
                      ),
                    }),
                  ).annotate({ description: 'The Role which the user has specified.' }),
                ),
              }),
            ).annotate({ readOnly: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            version: Schema.optionalKey(
              Schema.Struct({
                obsoleteDate: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  }),
                ),
                resourceVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'The resource version of the object in the response',
                    jsonSchemaExamples: ['2018-12-31'],
                  }),
                ),
              }),
            ),
          }).annotate({ description: 'The version of the resource' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Identifying code for the message',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Describes the message',
                      jsonSchemaExamples: ['<some warning>'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                      jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'An array that can contain additional information',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      jsonSchemaExamples: ['Warning'],
                    }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          }).fields,
          ...Schema.Struct({
            content: Schema.optionalKey(
              Schema.Struct({
                contactInformation: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      emailAddress: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                          ),
                          Schema.makeFilter((input) => [...input].length <= 255, {
                            expected: 'a string of at most 255 characters',
                          }),
                        ).annotate({
                          description: 'The e-mail address of the user.',
                          jsonSchemaExamples: ['info@loket.nl'],
                          readOnly: true,
                        }),
                      ),
                      phoneNumber: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 15, {
                              expected: 'a string of at most 15 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The phone number of the user.',
                          jsonSchemaExamples: ['+31 13-1234567'],
                          readOnly: false,
                        }),
                      ),
                      placeOfEmployment: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 24, {
                              expected: 'a string of at most 24 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The place of employment (standplaats) for the user.',
                          jsonSchemaExamples: ['Amsterdam office'],
                          readOnly: false,
                        }),
                      ),
                    }),
                  ).annotate({ readOnly: false }),
                ),
                personalDetails: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      firstName: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 28, {
                              expected: 'a string of at most 28 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The first name of the user',
                          jsonSchemaExamples: ['Susan'],
                          readOnly: false,
                        }),
                      ),
                      initials: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 6, {
                            expected: 'a string of at most 6 characters',
                          }),
                        ).annotate({
                          description: 'The initials of the user',
                          jsonSchemaExamples: ['S.L.'],
                          readOnly: false,
                        }),
                      ),
                      lastName: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 25, {
                            expected: 'a string of at most 25 characters',
                          }),
                        ).annotate({
                          description: 'The last name of the user',
                          jsonSchemaExamples: ['Bergen'],
                          readOnly: false,
                        }),
                      ),
                      prefix: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 10, {
                              expected: 'a string of at most 10 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'The prefix of the user',
                          jsonSchemaExamples: ['van'],
                          readOnly: false,
                        }),
                      ),
                    }),
                  ).annotate({ readOnly: false }),
                ),
                photo: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ).annotate({
                    description:
                      'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
                    jsonSchemaExamples: ['https://api.loket.nl/v2/user/photo/{version}'],
                    readOnly: true,
                  }),
                ),
                user: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      userCustomSpecifiedRole: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ),
                        ).annotate({
                          description: 'Further specification of the user role.\n',
                          jsonSchemaExamples: ['Secretariaat medewerker'],
                          readOnly: false,
                        }),
                      ),
                      userSpecifiedRole: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                jsonSchemaExamples: [3],
                                readOnly: false,
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                jsonSchemaExamples: ['Salarisadministrateur'],
                                readOnly: true,
                              }),
                            ),
                          }),
                        ).annotate({ description: 'The Role which the user has specified.' }),
                      ),
                    }),
                  ).annotate({ readOnly: false }),
                ),
              }),
            ),
          }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFiltersettingsEmployerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ employerId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            version: Schema.optionalKey(
              Schema.Struct({
                obsoleteDate: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  }),
                ),
                resourceVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'The resource version of the object in the response',
                    jsonSchemaExamples: ['2018-12-31'],
                  }),
                ),
              }),
            ),
          }).annotate({ description: 'The version of the resource' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Identifying code for the message',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Describes the message',
                      jsonSchemaExamples: ['<some warning>'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                      jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'An array that can contain additional information',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      jsonSchemaExamples: ['Warning'],
                    }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          }).fields,
          ...Schema.Struct({
            content: Schema.optionalKey(
              Schema.Struct({
                employmentFilter: Schema.optionalKey(
                  Schema.Struct({
                    filterOnAdministrations: Schema.optionalKey(
                      Schema.Array(
                        Schema.NullOr(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: false,
                              }),
                            ),
                          }),
                        ),
                      ),
                    ),
                    filterOnDepartments: Schema.optionalKey(
                      Schema.Array(
                        Schema.NullOr(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: false,
                              }),
                            ),
                          }),
                        ),
                      ),
                    ),
                    filterOnEmployedStatus: Schema.optionalKey(
                      Schema.Literals([
                        'AllEmployments',
                        'ActiveEmployments',
                        'ActiveAndFutureEmployments',
                        'ActiveAndHistoricEmployments',
                      ]).annotate({
                        description:
                          'Filter on the employedStatus, based on the start and end date of the employment.',
                        readOnly: false,
                      }),
                    ),
                    filterOnOnCallEmployment: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                      }),
                    ),
                  }),
                ),
              }),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFiltersettingsEmployerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employerId: Schema.String,
          employmentFilter: Schema.optionalKey(
            Schema.Struct({
              filterOnAdministrations: Schema.optionalKey(
                Schema.Array(
                  Schema.NullOr(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isUUID(),
                          Schema.isPattern(
                            /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                          ),
                        ).annotate({
                          description: 'The unique identifier of an object (GUID/UUID)',
                          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                          readOnly: false,
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              filterOnDepartments: Schema.optionalKey(
                Schema.Array(
                  Schema.NullOr(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isUUID(),
                          Schema.isPattern(
                            /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                          ),
                        ).annotate({
                          description: 'The unique identifier of an object (GUID/UUID)',
                          jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                          readOnly: false,
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              filterOnEmployedStatus: Schema.optionalKey(
                Schema.Literals([
                  'AllEmployments',
                  'ActiveEmployments',
                  'ActiveAndFutureEmployments',
                  'ActiveAndHistoricEmployments',
                ]).annotate({
                  description:
                    'Filter on the employedStatus, based on the start and end date of the employment.',
                  readOnly: false,
                }),
              ),
              filterOnOnCallEmployment: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description:
                    'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            version: Schema.optionalKey(
              Schema.Struct({
                obsoleteDate: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  }),
                ),
                resourceVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'The resource version of the object in the response',
                    jsonSchemaExamples: ['2018-12-31'],
                  }),
                ),
              }),
            ),
          }).annotate({ description: 'The version of the resource' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Identifying code for the message',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Describes the message',
                      jsonSchemaExamples: ['<some warning>'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                      jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'An array that can contain additional information',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      jsonSchemaExamples: ['Warning'],
                    }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          }).fields,
          ...Schema.Struct({
            content: Schema.optionalKey(
              Schema.Struct({
                employmentFilter: Schema.optionalKey(
                  Schema.Struct({
                    filterOnAdministrations: Schema.optionalKey(
                      Schema.Array(
                        Schema.NullOr(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: false,
                              }),
                            ),
                          }),
                        ),
                      ),
                    ),
                    filterOnDepartments: Schema.optionalKey(
                      Schema.Array(
                        Schema.NullOr(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: false,
                              }),
                            ),
                          }),
                        ),
                      ),
                    ),
                    filterOnEmployedStatus: Schema.optionalKey(
                      Schema.Literals([
                        'AllEmployments',
                        'ActiveEmployments',
                        'ActiveAndFutureEmployments',
                        'ActiveAndHistoricEmployments',
                      ]).annotate({
                        description:
                          'Filter on the employedStatus, based on the start and end date of the employment.',
                        readOnly: false,
                      }),
                    ),
                    filterOnOnCallEmployment: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
                      }),
                    ),
                  }),
                ),
              }),
            ),
          }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPhoto: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserPhoto: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'base64 encoded document file.',
              jsonSchemaExamples: ['YQ=='],
              readOnly: false,
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The mimetype of the data.',
              jsonSchemaExamples: ['image/jpeg'],
              readOnly: false,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserPhoto: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            version: Schema.optionalKey(
              Schema.Struct({
                obsoleteDate: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ).annotate({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  }),
                ),
                resourceVersion: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description: 'The resource version of the object in the response',
                    jsonSchemaExamples: ['2018-12-31'],
                  }),
                ),
              }),
            ),
          }).annotate({ description: 'The version of the resource' }).fields,
          ...Schema.Struct({
            messages: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'Identifying code for the message',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Describes the message',
                      jsonSchemaExamples: ['Invalid value for <field>'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                      jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    }),
                  ),
                  properties: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'An array that can contain additional information',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      jsonSchemaExamples: ['BrokenBusinessRule'],
                    }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description: 'a broken business rule indacateds that the given payload is not valide',
          }).fields,
          ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

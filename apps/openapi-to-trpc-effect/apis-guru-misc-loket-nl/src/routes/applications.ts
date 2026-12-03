import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplicationsApplicationIdAuthorizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()) }),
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
            _embedded: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  activity: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'name of the activity',
                      jsonSchemaExamples: ['GetEmployersByUserId'],
                      readOnly: true,
                    }),
                  ),
                  allowedRoles: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({
                            description: 'description of the role',
                            jsonSchemaExamples: ['Provider'],
                            readOnly: true,
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isUUID(),
                            Schema.isPattern(
                              /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                            ),
                          ).annotate({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                    }),
                  ),
                  displayName: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'description of the activity',
                      jsonSchemaExamples: ['Lijst werkgevers'],
                      readOnly: true,
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isUUID(),
                      Schema.isPattern(
                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                      ),
                    ).annotate({
                      description: 'The unique identifier of an object (GUID/UUID)',
                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                      readOnly: true,
                    }),
                  ),
                  requiredEmployerModules: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({
                            description: 'description of the authorization (recht in loket)',
                            jsonSchemaExamples: ['Personeelsregistratie'],
                            readOnly: true,
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isUUID(),
                            Schema.isPattern(
                              /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                            ),
                          ).annotate({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                    }),
                  ),
                  requiredUserAuthorizations: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        availableForEmployerUser: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates if the authorization is available for an employer user',
                            jsonSchemaExamples: [true],
                            readOnly: true,
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({
                            description: 'description of the authorization (recht in loket)',
                            jsonSchemaExamples: ['Beheren dienstverbanden'],
                            readOnly: true,
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isUUID(),
                            Schema.isPattern(
                              /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                            ),
                          ).annotate({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
                    }),
                  ),
                }),
              ),
            ),
          }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

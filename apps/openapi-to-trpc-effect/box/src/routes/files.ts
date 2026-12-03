import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
import {
  AppItemAssociationsSchema,
  ClassificationSchema,
  CollaborationsSchema,
  CommentsSchema,
  FileFullSchema,
  FileVersionFullSchema,
  FileVersionsSchema,
  FilesSchema,
  MetadataFullSchema,
  MetadataInstanceValueSchema,
  MetadatasSchema,
  SharedLinkOtpWritableSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  TasksSchema,
  TrashFileRestoredSchema,
  TrashFileSchema,
  UploadPartPlanSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionPlanResponseSchema,
  UploadSessionSchema,
  UploadUrlSchema,
  UploadedPartSchema,
  WatermarkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
              jsonSchemaExamples: ['NewFile.txt'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
              jsonSchemaExamples: ['The latest reports. Automatically updated'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                  jsonSchemaExamples: ['12346930'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
                    }),
                  )(input),
                ),
              ),
          ),
          shared_link: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                access: Schema.optionalKey(
                  Schema.Literals(['open', 'company', 'collaborators']).annotate({
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    jsonSchemaExamples: ['open'],
                  }),
                ),
                password: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    jsonSchemaExamples: ['do-n8t-use-this-Password'],
                  }),
                ),
                vanity_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                    jsonSchemaExamples: ['my-shared-link'],
                  }),
                ),
                unshared_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                    jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                  }),
                ),
                permissions: Schema.optionalKey(
                  Schema.Struct({
                    can_download: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                  }),
                ),
                one_time_passcode: Schema.optionalKey(
                  (() => {
                    const M0 = SharedLinkOtpWritableSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'One-time-passcode (OTP) settings for the shared link.',
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              })
                .annotate({
                  description:
                    'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
                })
                .check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description:
                          'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
                      }),
                    )(input),
                  ),
                ),
            ),
          ),
          lock: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(
                Schema.Struct({
                  access: Schema.optionalKey(
                    Schema.Literal('lock').annotate({
                      description: 'The type of this object.',
                      jsonSchemaExamples: ['lock'],
                    }),
                  ),
                  expires_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'Defines the time at which the lock expires.',
                      jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                    }),
                  ),
                  is_download_prevented: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines if the file can be downloaded while it is locked.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(Schema.makeFilter((input) => ['type'].every((key) => key in input))),
            ).annotate({
              description:
                'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
            }),
          ),
          disposition_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
              jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Struct({
              can_download: Schema.optionalKey(
                Schema.Literals(['open', 'company']).annotate({
                  description:
                    "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                  jsonSchemaExamples: ['open'],
                }),
              ),
            }).annotate({ description: 'Defines who can download a file.' }),
          ),
          collections: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The unique identifier for this object.',
                      jsonSchemaExamples: ['11446498'],
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The type for this object.',
                      jsonSchemaExamples: ['file'],
                    }),
                  ),
                }).annotate({ description: 'The bare basic reference for an object.' }),
              ),
            ).annotate({
              description:
                'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
                jsonSchemaExamples: [['approved']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional new name for the file.',
              jsonSchemaExamples: ['Restored.docx'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
                    }),
                  )(input),
                ),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrashFileRestoredSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdAppItemAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          marker: Schema.optionalKey(Schema.String),
          application_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppItemAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          version: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsFilesContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name for the file.',
              jsonSchemaExamples: ['File.mp4'],
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The size of the file in bytes.',
              jsonSchemaExamples: [1024],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description: 'The parent folder to upload the file to.',
                    }),
                  )(input),
                ),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description: 'The ID of the folder to upload the new file to.',
            jsonSchemaExamples: ['0'],
          }),
          file_size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The total number of bytes of the file to be uploaded.',
              jsonSchemaExamples: [104857600],
            }),
          file_name: Schema.String.annotate({
            description: 'The name of new file.',
            jsonSchemaExamples: ['Project.mov'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdUploadSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          file_size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The total number of bytes of the file to be uploaded.',
              jsonSchemaExamples: [104857600],
            }),
          file_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The optional new name of new file.',
              jsonSchemaExamples: ['Project.mov'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesUploadSessionsUploadSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UploadSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesUploadSessionsUploadSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UploadedPartSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesUploadSessionsUploadSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upload_session_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesUploadSessionsUploadSessionIdParts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload_session_id: Schema.String,
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadPartsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessionsUploadSessionIdPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload_session_id: Schema.String,
          parts: Schema.Array(UploadPartPlanSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'The list of parts to check for existence.',
              jsonSchemaExamples: [
                [
                  {
                    offset: 0,
                    size: 8388608,
                    sha512:
                      'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
                  },
                  {
                    offset: 8388608,
                    size: 8388608,
                    sha512:
                      '588fde2156e1d8b23c9ca88ed3bed7bd1270e6ba0bb5b97b294ea1498952d7fd505e406097638514df92e9c5fecd0e73bd872499fcd7ea18eeb18567d0e09020',
                  },
                ],
              ],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadSessionPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessionsUploadSessionIdCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload_session_id: Schema.String,
          parts: Schema.Array(UploadPartSchema).annotate({
            description:
              'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
              jsonSchemaExamples: ['FileCopy.txt'],
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional ID of the specific file version to copy.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          parent: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of folder to copy the file to.',
              jsonSchemaExamples: ['0'],
            }),
          }).annotate({ description: 'The destination folder to copy the file to.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdThumbnailExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          extension: Schema.Literals(['png', 'jpg']),
          min_height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(32),
              Schema.isLessThanOrEqualTo(320),
            ),
          ),
          min_width: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(32),
              Schema.isLessThanOrEqualTo(320),
            ),
          ),
          max_height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(32),
              Schema.isLessThanOrEqualTo(320),
            ),
          ),
          max_width: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(32),
              Schema.isLessThanOrEqualTo(320),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCollaborations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TasksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdTrash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrashFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdTrash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          file_version_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          file_version_id: Schema.String,
          trashed_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Set this to `null` to clear\nthe date and restore the file.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, file_version_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdVersionsCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The file version ID.',
              jsonSchemaExamples: ['11446498'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('file_version').annotate({
              description: 'The type to promote.',
              jsonSchemaExamples: ['file_version'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileVersionFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, view: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadatasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClassificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              op: Schema.Literal('replace').annotate({
                description: 'The value will always be `replace`.',
                jsonSchemaExamples: ['replace'],
              }),
              path: Schema.Literal('/Box__Security__Classification__Key').annotate({
                description: 'Defines classifications\navailable in the enterprise.',
                jsonSchemaExamples: ['/Box__Security__Classification__Key'],
              }),
              value: Schema.String.annotate({
                description:
                  'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
                jsonSchemaExamples: ['Sensitive'],
              }),
            }).annotate({
              description:
                'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
            }),
          ).annotate({
            description:
              'A list containing the one change to make, to\nupdate the classification label.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          Box__Security__Classification__Key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
              jsonSchemaExamples: ['Sensitive'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
          view: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              op: Schema.optionalKey(
                Schema.Literals(['add', 'replace', 'remove', 'test', 'move', 'copy']).annotate({
                  description:
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  jsonSchemaExamples: ['add'],
                }),
              ),
              path: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                  jsonSchemaExamples: ['/currentState'],
                }),
              ),
              value: Schema.optionalKey(MetadataInstanceValueSchema),
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                  jsonSchemaExamples: ['/nextState'],
                }),
              ),
            }).annotate({
              description:
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            }),
          ).annotate({
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
          body: Schema.Record(
            Schema.String,
            Schema.Unknown.check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Unknown.annotate({ jsonSchemaExamples: ['Aaron Levie'] }))(input),
              ),
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Unknown.annotate({
                    description:
                      'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
                  }),
                )(input),
              ),
            ),
          ).annotate({ jsonSchemaExamples: [{ name: 'Aaron Levie' }] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SkillCardsMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              op: Schema.optionalKey(
                Schema.Literal('replace').annotate({
                  description: 'The value will always be `replace`.',
                  jsonSchemaExamples: ['replace'],
                }),
              ),
              path: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
                  jsonSchemaExamples: ['/cards/0'],
                }),
              ),
              value: Schema.optionalKey(
                (() => {
                  const M0 = SkillCardSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The card to insert into the list of cards at the\nposition defined by `path`.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'An operation that replaces an existing card.' }),
          ).annotate({
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillCardsMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          cards: Schema.Array(SkillCardSchema).annotate({
            description: 'A list of Box Skill cards to apply to this file.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillCardsMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdWatermark: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WatermarkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdWatermark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          watermark: Schema.Struct({
            imprint: Schema.Literal('default').annotate({
              description: 'The type of watermark to apply.\n\nCurrently only supports one option.',
              jsonSchemaExamples: ['default'],
            }),
          }).annotate({ description: 'The watermark to imprint on the file.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatermarkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdWatermark: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdGetSharedLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String, fields: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdAddSharedLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.String,
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-n8t-use-this-Password'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_preview: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdUpdateSharedLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.String,
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-n8t-use-this-Password'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_preview: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The settings for the shared link to update.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdRemoveSharedLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          fields: Schema.String,
          shared_link: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'By setting this value to `null`, the shared link\nis removed from the file.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

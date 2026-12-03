import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ file_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(FileFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
            ),
            v.metadata({ examples: ['NewFile.txt'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
            ),
            v.metadata({ examples: ['The latest reports. Automatically updated'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                  user_id: v.pipe(
                    v.string(),
                    v.description(
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    ),
                    v.metadata({ examples: ['12346930'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
              ),
            ),
          ]),
        ),
        shared_link: v.optional(
          v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    access: v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                    password: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                      ),
                      v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                    ),
                    vanity_name: v.pipe(
                      v.string(),
                      v.description(
                        'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                      ),
                      v.metadata({ examples: ['my-shared-link'] }),
                    ),
                    unshared_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                      ),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                    permissions: v.partial(
                      v.object({
                        can_download: v.pipe(
                          v.boolean(),
                          v.description(
                            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                    ),
                    one_time_passcode: v.intersect([
                      SharedLinkOtpWritableSchema,
                      v.pipe(
                        v.any(),
                        v.description('One-time-passcode (OTP) settings for the shared link.'),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
                ),
              ),
            ]),
          ),
        ),
        lock: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.looseObject({
                  access: v.optional(
                    v.pipe(
                      v.literal('lock'),
                      v.description('The type of this object.'),
                      v.metadata({ examples: ['lock'] }),
                    ),
                  ),
                  expires_at: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Defines the time at which the lock expires.'),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                  ),
                  is_download_prevented: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Defines if the file can be downloaded while it is locked.'),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                }),
                v.check((input) => ['type'].every((key) => key in input)),
              ),
            ),
            v.description(
              'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
            ),
          ),
        ),
        disposition_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                can_download: v.pipe(
                  v.picklist(['open', 'company']),
                  v.description(
                    "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
              }),
            ),
            v.description('Defines who can download a file.'),
          ),
        ),
        collections: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier for this object.'),
                        v.metadata({ examples: ['11446498'] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type for this object.'),
                        v.metadata({ examples: ['file'] }),
                      ),
                    }),
                  ),
                  v.description('The bare basic reference for an object.'),
                ),
              ),
            ),
            v.description(
              'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            ),
            v.metadata({ examples: [['approved']] }),
          ),
        ),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileId: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional new name for the file.'),
            v.metadata({ examples: ['Restored.docx'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(TrashFileRestoredSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure.input(v.object({ file_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdAppItemAssociations: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
        application_type: v.optional(v.string()),
      }),
    )
    .output(AppItemAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        version: v.optional(v.string()),
        access_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdContent: t.procedure
    .input(v.object({ file_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesContent: t.procedure
    .input(v.partial(v.object({ fields: v.array(v.string()) })))
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsFilesContent: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name for the file.'),
            v.metadata({ examples: ['File.mp4'] }),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The size of the file in bytes.'),
            v.metadata({ examples: [1024] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(v.any(), v.description('The parent folder to upload the file to.')),
          ]),
        }),
      ),
    )
    .output(UploadUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessions: t.procedure
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to upload the new file to.'),
          v.metadata({ examples: ['0'] }),
        ),
        file_size: v.pipe(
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
          v.description('The total number of bytes of the file to be uploaded.'),
          v.metadata({ examples: [104857600] }),
        ),
        file_name: v.pipe(
          v.string(),
          v.description('The name of new file.'),
          v.metadata({ examples: ['Project.mov'] }),
        ),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdUploadSessions: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        file_size: v.pipe(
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
          v.description('The total number of bytes of the file to be uploaded.'),
          v.metadata({ examples: [104857600] }),
        ),
        file_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The optional new name of new file.'),
            v.metadata({ examples: ['Project.mov'] }),
          ),
        ),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesUploadSessionsUploadSessionId: t.procedure
    .input(v.object({ upload_session_id: v.string() }))
    .output(UploadSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesUploadSessionsUploadSessionId: t.procedure
    .input(v.object({ upload_session_id: v.string() }))
    .output(UploadedPartSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesUploadSessionsUploadSessionId: t.procedure
    .input(v.object({ upload_session_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesUploadSessionsUploadSessionIdParts: t.procedure
    .input(
      v.object({
        upload_session_id: v.string(),
        offset: v.optional(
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
          0n,
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(UploadPartsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessionsUploadSessionIdPlan: t.procedure
    .input(
      v.object({
        upload_session_id: v.string(),
        parts: v.pipe(
          v.pipe(v.array(UploadPartPlanSchema), v.minLength(1)),
          v.description('The list of parts to check for existence.'),
          v.metadata({
            examples: [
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
        ),
      }),
    )
    .output(UploadSessionPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesUploadSessionsUploadSessionIdCommit: t.procedure
    .input(
      v.object({
        upload_session_id: v.string(),
        parts: v.pipe(
          v.array(UploadPartSchema),
          v.description(
            'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          ),
        ),
      }),
    )
    .output(FilesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCopy: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
            ),
            v.metadata({ examples: ['FileCopy.txt'] }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional ID of the specific file version to copy.'),
            v.metadata({ examples: ['0'] }),
          ),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of folder to copy the file to.'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The destination folder to copy the file to.'),
        ),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdThumbnailExtension: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        extension: v.picklist(['png', 'jpg']),
        min_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(320))),
        min_width: v.optional(v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(320))),
        max_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(320))),
        max_width: v.optional(v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(320))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCollaborations: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(CollaborationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdComments: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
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
          0n,
        ),
      }),
    )
    .output(CommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdTasks: t.procedure
    .input(v.object({ file_id: v.string() }))
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdTrash: t.procedure
    .input(v.object({ file_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(TrashFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdTrash: t.procedure.input(v.object({ file_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdVersions: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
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
          0n,
        ),
      }),
    )
    .output(FileVersionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        file_version_id: v.string(),
      }),
    )
    .output(FileVersionFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdVersionsFileVersionId: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        file_version_id: v.string(),
        trashed_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Set this to `null` to clear\nthe date and restore the file.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(FileVersionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdVersionsFileVersionId: t.procedure
    .input(v.object({ file_id: v.string(), file_version_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdVersionsCurrent: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The file version ID.'),
            v.metadata({ examples: ['11446498'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('file_version'),
            v.description('The type to promote.'),
            v.metadata({ examples: ['file_version'] }),
          ),
        ),
      }),
    )
    .output(FileVersionFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadata: t.procedure
    .input(v.object({ file_id: v.string(), view: v.optional(v.string()) }))
    .output(MetadatasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(v.object({ file_id: v.string() }))
    .output(ClassificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.object({
                op: v.pipe(
                  v.literal('replace'),
                  v.description('The value will always be `replace`.'),
                  v.metadata({ examples: ['replace'] }),
                ),
                path: v.pipe(
                  v.literal('/Box__Security__Classification__Key'),
                  v.description('Defines classifications\navailable in the enterprise.'),
                  v.metadata({ examples: ['/Box__Security__Classification__Key'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
                  ),
                  v.metadata({ examples: ['Sensitive'] }),
                ),
              }),
              v.description(
                'The operation to perform on the classification\nmetadata template instance. In this case, it use\nused to replace the value stored for the\n`Box__Security__Classification__Key` field with a new\nvalue.',
              ),
            ),
          ),
          v.description(
            'A list containing the one change to make, to\nupdate the classification label.',
          ),
        ),
      }),
    )
    .output(ClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        Box__Security__Classification__Key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            ),
            v.metadata({ examples: ['Sensitive'] }),
          ),
        ),
      }),
    )
    .output(ClassificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: t.procedure
    .input(v.object({ file_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
        view: v.optional(v.string()),
      }),
    )
    .output(MetadataFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  op: v.pipe(
                    v.picklist(['add', 'replace', 'remove', 'test', 'move', 'copy']),
                    v.description(
                      'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                    ),
                    v.metadata({ examples: ['add'] }),
                  ),
                  path: v.pipe(
                    v.string(),
                    v.description(
                      'The location in the metadata JSON object\nto apply the changes to, in the format of a\n[JSON-Pointer](https://tools.ietf.org/html/rfc6901).\n\nThe path must always be prefixed with a `/` to represent the root\nof the template. The characters `~` and `/` are reserved\ncharacters and must be escaped in the key.',
                    ),
                    v.metadata({ examples: ['/currentState'] }),
                  ),
                  value: MetadataInstanceValueSchema,
                  from: v.pipe(
                    v.string(),
                    v.description(
                      'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                    ),
                    v.metadata({ examples: ['/nextState'] }),
                  ),
                }),
              ),
              v.description(
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
              ),
            ),
          ),
          v.description(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ninstance.\n\nThe changes are represented as a JSON array of\noperation objects.',
          ),
        ),
      }),
    )
    .output(MetadataFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
        body: v.pipe(
          v.record(
            v.string(),
            v.intersect([
              v.any(),
              v.pipe(v.any(), v.metadata({ examples: ['Aaron Levie'] })),
              v.pipe(
                v.any(),
                v.description(
                  'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.\nFor a taxonomy field, the value should be a list of the node identifiers\nof the selected taxonomy nodes, since taxonomy fields support multi-select.\nIf a single select taxonomy field is being set, the list should contain a \nsingle node identifier.',
                ),
              ),
            ]),
          ),
          v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
        ),
      }),
    )
    .output(MetadataFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(v.object({ file_id: v.string() }))
    .output(SkillCardsMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  op: v.pipe(
                    v.literal('replace'),
                    v.description('The value will always be `replace`.'),
                    v.metadata({ examples: ['replace'] }),
                  ),
                  path: v.pipe(
                    v.string(),
                    v.description(
                      'The JSON Path that represents the card to replace. In most cases\nthis will be in the format `/cards/{index}` where `index` is the\nzero-indexed position of the card in the list of cards.',
                    ),
                    v.metadata({ examples: ['/cards/0'] }),
                  ),
                  value: v.intersect([
                    SkillCardSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The card to insert into the list of cards at the\nposition defined by `path`.',
                      ),
                    ),
                  ]),
                }),
              ),
              v.description('An operation that replaces an existing card.'),
            ),
          ),
          v.description(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          ),
        ),
      }),
    )
    .output(SkillCardsMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        cards: v.pipe(
          v.array(SkillCardSchema),
          v.description('A list of Box Skill cards to apply to this file.'),
        ),
      }),
    )
    .output(SkillCardsMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdMetadataGlobalBoxSkillsCards: t.procedure
    .input(v.object({ file_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdWatermark: t.procedure
    .input(v.object({ file_id: v.string() }))
    .output(WatermarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdWatermark: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        watermark: v.pipe(
          v.object({
            imprint: v.pipe(
              v.literal('default'),
              v.description(
                'The type of watermark to apply.\n\nCurrently only supports one option.',
              ),
              v.metadata({ examples: ['default'] }),
            ),
          }),
          v.description('The watermark to imprint on the file.'),
        ),
      }),
    )
    .output(WatermarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdWatermark: t.procedure.input(v.object({ file_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdGetSharedLink: t.procedure
    .input(v.object({ file_id: v.string(), fields: v.string() }))
    .output(FileFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdAddSharedLink: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        ),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdUpdateSharedLink: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileIdRemoveSharedLink: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the file.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(FileFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

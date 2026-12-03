import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClassificationSchema,
  CollaborationsSchema,
  CommentsSchema,
  FileSchema,
  FileVersionSchema,
  FileVersionsSchema,
  FilesSchema,
  KeywordSkillCardSchema,
  MetadataSchema,
  MetadatasSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  StatusSkillCardSchema,
  TasksSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
  TrashFileRestoredSchema,
  TrashFileSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionSchema,
  UploadUrlSchema,
  UploadedPartSchema,
  WatermarkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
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
            v.description('The name for the file'),
            v.metadata({ examples: ['File.mp4'] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item'),
            ),
            v.pipe(v.any(), v.description('The parent folder to upload the file to')),
          ]),
          size: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The size of the file in bytes'),
            v.metadata({ examples: [1024] }),
          ),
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
        file_name: v.pipe(
          v.string(),
          v.description('The name of new file'),
          v.metadata({ examples: ['Project.mov'] }),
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
          v.description('The total number of bytes of the file to be uploaded'),
          v.metadata({ examples: [104857600] }),
        ),
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to upload the new file to.'),
          v.metadata({ examples: ['0'] }),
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
  postFilesUploadSessionsUploadSessionIdCommit: t.procedure
    .input(
      v.object({
        upload_session_id: v.string(),
        parts: v.pipe(
          v.array(UploadPartSchema),
          v.description('The list details for the uploaded parts'),
        ),
      }),
    )
    .output(FilesSchema)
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
  getFilesFileId: t.procedure
    .input(v.object({ file_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
            ),
            v.metadata({ examples: ['The latest reports. Automatically updated'] }),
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
        lock: v.optional(
          v.pipe(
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
            v.description(
              'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional different name for the file. This can be used to\nrename the file.',
            ),
            v.metadata({ examples: ['NewFile.txt'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
              ),
            ),
          ]),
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
        shared_link: v.optional(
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
                    v.string(),
                    v.description(
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                    ),
                    v.metadata({ examples: ['do-not-use-this-password'] }),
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
                  vanity_name: v.pipe(
                    v.string(),
                    v.description(
                      'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                    ),
                    v.metadata({ examples: ['my-shared-link'] }),
                  ),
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
    .output(FileSchema)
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
                    v.description('The ID of parent item'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item'),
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
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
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
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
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
                  }),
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
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdGetSharedLink: t.procedure
    .input(v.object({ file_id: v.string(), fields: v.string() }))
    .output(FileSchema)
    .query(() => {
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
    .output(FileSchema)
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
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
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
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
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
                  }),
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
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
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
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional ID of the specific file version to copy.'),
            v.metadata({ examples: ['0'] }),
          ),
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdMetadata: t.procedure
    .input(v.object({ file_id: v.string() }))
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
              v.partial(
                v.object({
                  op: v.pipe(
                    v.literal('replace'),
                    v.description('`replace`'),
                    v.metadata({ examples: ['replace'] }),
                  ),
                  path: v.pipe(
                    v.literal('/Box__Security__Classification__Key'),
                    v.description('`/Box__Security__Classification__Key`'),
                    v.metadata({ examples: ['/Box__Security__Classification__Key'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
                    ),
                    v.metadata({ examples: ['Sensitive'] }),
                  ),
                }),
              ),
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
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](e://get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema)\nwhich lists all available classification keys.',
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
                    v.description('`replace`'),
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
                    v.union([
                      SkillCardSchema,
                      KeywordSkillCardSchema,
                      TimelineSkillCardSchema,
                      TranscriptSkillCardSchema,
                      StatusSkillCardSchema,
                    ]),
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
          v.array(
            v.union([
              SkillCardSchema,
              KeywordSkillCardSchema,
              TimelineSkillCardSchema,
              TranscriptSkillCardSchema,
              StatusSkillCardSchema,
            ]),
          ),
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
  getFilesFileIdMetadataScopeTemplateKey: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .output(MetadataSchema)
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
                  from: v.pipe(
                    v.string(),
                    v.description(
                      'The location in the metadata JSON object to move or copy a value\nfrom. Required for `move` or `copy` operations and must be in the\nformat of a [JSON-Pointer](https://tools.ietf.org/html/rfc6901).',
                    ),
                    v.metadata({ examples: ['/nextState'] }),
                  ),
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
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The value to be set or tested.\n\nRequired for `add`, `replace`, and `test` operations. For `add`,\nif the value exists already the previous value will be overwritten\nby the new value. For `replace`, the value must exist before\nreplacing.\n\nFor `test`, the existing value at the `path` location must match\nthe specified value.',
                    ),
                    v.metadata({ examples: ['reviewed'] }),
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
    .output(MetadataSchema)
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
            v.pipe(
              v.string(),
              v.description(
                'A value for each of the fields that are present on the metadata\ntemplate.\n\nFor the `global.properties` template this can be an a list of zero\nor more fields, as this template allows for any generic key-value\npairs to be stored on the template.',
              ),
              v.metadata({ examples: ['Aaron Levie'] }),
            ),
          ),
          v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
        ),
      }),
    )
    .output(MetadataSchema)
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
  getFilesFileIdTasks: t.procedure
    .input(v.object({ file_id: v.string() }))
    .output(TasksSchema)
    .query(() => {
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
  getFilesFileIdTrash: t.procedure
    .input(v.object({ file_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(TrashFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdTrash: t.procedure.input(v.object({ file_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFilesFileIdUploadSessions: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        file_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The optional new name of new file'),
            v.metadata({ examples: ['Project.mov'] }),
          ),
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
          v.description('The total number of bytes of the file to be uploaded'),
          v.metadata({ examples: [104857600] }),
        ),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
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
  postFilesFileIdVersionsCurrent: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(v.array(v.string())),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The file version ID'),
            v.metadata({ examples: ['11446498'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('file_version'),
            v.description('The type to promote'),
            v.metadata({ examples: ['file_version'] }),
          ),
        ),
      }),
    )
    .output(FileVersionSchema)
    .mutation(() => {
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
    .output(FileVersionSchema)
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
            v.string(),
            v.description('Set this to `null` to clear\nthe date and restore the file.'),
            v.metadata({ examples: ['null'] }),
          ),
        ),
      }),
    )
    .output(FileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdVersionsFileVersionId: t.procedure
    .input(v.object({ file_id: v.string(), file_version_id: v.string() }))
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
          v.description('The watermark to imprint on the file'),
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
})

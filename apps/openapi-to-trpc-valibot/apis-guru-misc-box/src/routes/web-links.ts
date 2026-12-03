import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TrashWebLinkRestoredSchema, TrashWebLinkSchema, WebLinkSchema } from '../components'

const t = initTRPC.create()

export const webLinksRouter = t.router({
  postWebLinks: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the web link.'),
            v.metadata({ examples: ['Cloud Content Management'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the web link. Defaults to the URL if not set.'),
            v.metadata({ examples: ['Box Website'] }),
          ),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of parent folder'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The parent folder to create the web link within.'),
        ),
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
        url: v.pipe(
          v.string(),
          v.description(
            'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
          ),
          v.metadata({ examples: ['https://box.com'] }),
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkId: t.procedure
    .input(v.object({ web_link_id: v.string() }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkId: t.procedure
    .input(
      v.object({
        web_link_id: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A new description of the web link.'),
            v.metadata({ examples: ['Cloud Content Management'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A new name for the web link. Defaults to the URL if not set.'),
            v.metadata({ examples: ['Box Website'] }),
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
                'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
              ),
            ),
          ]),
        ),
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
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
            ),
            v.metadata({ examples: ['https://box.com'] }),
          ),
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebLinksWebLinkId: t.procedure
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.optional(v.array(v.string())),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional new name for the web link.'),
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
                'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(TrashWebLinkRestoredSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebLinksWebLinkId: t.procedure.input(v.object({ web_link_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWebLinksWebLinkIdAddSharedLink: t.procedure
    .input(
      v.object({
        web_link_id: v.string(),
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
                      v.description('This value can only be `true` is `type` is `file`.'),
                      v.metadata({ examples: [false] }),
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
              'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkIdGetSharedLink: t.procedure
    .input(v.object({ web_link_id: v.string(), fields: v.string() }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkIdRemoveSharedLink: t.procedure
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the web link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkIdUpdateSharedLink: t.procedure
    .input(
      v.object({
        web_link_id: v.string(),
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
                      v.description('This value can only be `true` is `type` is `file`.'),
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
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkIdTrash: t.procedure
    .input(v.object({ web_link_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(TrashWebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebLinksWebLinkIdTrash: t.procedure
    .input(v.object({ web_link_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

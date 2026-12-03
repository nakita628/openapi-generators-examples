import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TrashWebLinkRestoredSchema, TrashWebLinkSchema, WebLinkSchema } from '../components'

const t = initTRPC.create()

export const webLinksRouter = t.router({
  postWebLinks: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .meta({
            description: 'Description of the web link.',
            examples: ['Cloud Content Management'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the web link. Defaults to the URL if not set.',
            examples: ['Box Website'],
          })
          .exactOptional(),
        parent: z
          .object({
            id: z.string().meta({ description: 'The ID of parent folder', examples: ['0'] }),
          })
          .meta({ description: 'The parent folder to create the web link within.' }),
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
            examples: ['https://box.com'],
          }),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkId: t.procedure
    .input(z.object({ web_link_id: z.string() }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkId: t.procedure
    .input(
      z.object({
        web_link_id: z.string(),
        description: z
          .string()
          .meta({
            description: 'A new description of the web link.',
            examples: ['Cloud Content Management'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A new name for the web link. Defaults to the URL if not set.',
            examples: ['Box Website'],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item' }),
            z
              .any()
              .meta({
                description:
                  'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
              }),
          )
          .exactOptional(),
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
            examples: ['https://box.com'],
          })
          .exactOptional(),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebLinksWebLinkId: t.procedure
    .input(
      z.object({
        web_link_id: z.string(),
        fields: z.array(z.string()).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'An optional new name for the web link.',
            examples: ['Restored.docx'],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item' }),
            z
              .any()
              .meta({
                description:
                  'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(TrashWebLinkRestoredSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebLinksWebLinkId: t.procedure.input(z.object({ web_link_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWebLinksWebLinkIdAddSharedLink: t.procedure
    .input(
      z.object({
        web_link_id: z.string(),
        fields: z.string(),
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description: 'This value can only be `true` is `type` is `file`.',
                    examples: [false],
                  })
                  .exactOptional(),
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
          })
          .exactOptional(),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkIdGetSharedLink: t.procedure
    .input(z.object({ web_link_id: z.string(), fields: z.string() }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkIdRemoveSharedLink: t.procedure
    .input(
      z.object({
        web_link_id: z.string(),
        fields: z.string(),
        shared_link: z
          .object({})
          .nullable()
          .meta({
            description:
              'By setting this value to `null`, the shared link\nis removed from the web link.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkIdUpdateSharedLink: t.procedure
    .input(
      z.object({
        web_link_id: z.string(),
        fields: z.string(),
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description: 'This value can only be `true` is `type` is `file`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkIdTrash: t.procedure
    .input(z.object({ web_link_id: z.string(), fields: z.array(z.string()).exactOptional() }))
    .output(TrashWebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebLinksWebLinkIdTrash: t.procedure
    .input(z.object({ web_link_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

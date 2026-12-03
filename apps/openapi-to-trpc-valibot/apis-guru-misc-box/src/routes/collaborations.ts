import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollaborationSchema, CollaborationsSchema } from '../components'

const t = initTRPC.create()

export const collaborationsRouter = t.router({
  getCollaborations: t.procedure
    .input(
      v.object({
        status: v.literal('pending'),
        fields: v.optional(v.array(v.string())),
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
    .output(CollaborationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborations: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        notify: v.optional(v.boolean()),
        accessible_by: v.pipe(
          v.object({
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
                ),
                v.metadata({ examples: ['23522323'] }),
              ),
            ),
            login: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
                ),
                v.metadata({ examples: ['john@example.com'] }),
              ),
            ),
            type: v.pipe(
              v.picklist(['user', 'group']),
              v.description('The type of collaborator to invite.'),
              v.metadata({ examples: ['user'] }),
            ),
          }),
          v.description('The user or group to give access to the item.'),
        ),
        can_view_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
            ),
            v.metadata({ examples: [true] }),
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
            v.description(
              'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
            ),
            v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
          ),
        ),
        item: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item that will be granted access to'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'folder']),
              v.description(
                'The type of the item that this collaboration will be\ngranted access to',
              ),
              v.metadata({ examples: ['file'] }),
            ),
          }),
          v.description('The item to attach the comment to.'),
        ),
        role: v.pipe(
          v.picklist([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
          v.description('The level of access granted.'),
          v.metadata({ examples: ['editor'] }),
        ),
      }),
    )
    .output(CollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationsCollaborationId: t.procedure
    .input(v.object({ collaboration_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(CollaborationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollaborationsCollaborationId: t.procedure
    .input(
      v.object({
        collaboration_id: v.string(),
        can_view_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
            ),
            v.metadata({ examples: [true] }),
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
            v.description(
              'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
            ),
            v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
          ),
        ),
        role: v.pipe(
          v.picklist([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
            'owner',
          ]),
          v.description('The level of access granted.'),
          v.metadata({ examples: ['editor'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['pending', 'accepted', 'rejected']),
            v.description(
              '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
            ),
            v.metadata({ examples: ['accepted'] }),
          ),
        ),
      }),
    )
    .output(CollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationsCollaborationId: t.procedure
    .input(v.object({ collaboration_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const asmRouter = t.router({
  getAsmGroups: t.procedure
    .input(v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })))
    .output(v.array(SuppressionGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroups: t.procedure
    .input(SuppressionGroupRequestBaseSchema)
    .output(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A brief description of the suppression group.'),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the suppression group.'),
        ),
        is_default: v.pipe(
          v.boolean(),
          v.description('Indicates if this is the default suppression group.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the suppression group.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupId: t.procedure
    .input(v.object({ group_id: v.string() }))
    .output(
      v.intersect([
        SuppressionGroupRequestBaseSchema,
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the suppression group.'),
          ),
          last_email_sent_at: v.optional(v.nullable(v.string())),
          unsubscribes: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of unsubscribes, or suppressions, in this group.'),
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupId: t.procedure
    .input(v.object({ group_id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAsmGroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        body: v.pipe(
          SuppressionGroupRequestBaseSchema,
          v.metadata({
            examples: [
              {
                description: 'Suggestions for items our users might like.',
                id: 103,
                name: 'Item Suggestions',
              },
            ],
          }),
        ),
      }),
    )
    .output(SuppressionGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupIdSuppressions: t.procedure
    .input(v.object({ group_id: v.string() }))
    .output(
      v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The list of email addresses belonging to the given suppression group.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressions: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        recipient_emails: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description('The array of email addresses to add or find.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          recipient_emails: v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description('The email addresses you added to the unsubscribe group'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressionsSearch: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        recipient_emails: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description('The array of email addresses to add or find.'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The email address from your search that do exist in the suppression group.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupIdSuppressionsEmail: t.procedure
    .input(v.object({ group_id: v.string(), email: v.string() }))
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressions: t.procedure
    .output(
      v.array(
        v.object({
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('A UNIX timestamp indicating when the suppression was created.'),
          ),
          email: v.pipe(v.string(), v.description('The email address that was suppressed.')),
          group_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the suppression group that this email address belongs to.'),
          ),
          group_name: v.pipe(
            v.string(),
            v.description('The name of the suppression group that this email address belongs to.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmSuppressionsGlobal: t.procedure
    .input(SuppressionsRequestSchema)
    .output(
      v.object({
        recipient_emails: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description('The email addresses that are globally suppressed'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsGlobalEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.object({
        recipient_email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmSuppressionsGlobalEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.object({
        suppressions: v.pipe(
          v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('The description of the suppression group.'),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The id of the suppression group.'),
              ),
              is_default: v.pipe(
                v.boolean(),
                v.description('Indicates if the suppression group  is set as the default.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the suppression group.')),
              suppressed: v.pipe(
                v.boolean(),
                v.description('Indicates if the given email address is suppressed for this group.'),
              ),
            }),
          ),
          v.description('The array of suppression groups.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

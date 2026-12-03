import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphAuthoredNoteCollectionResponseSchema,
  MicrosoftGraphAuthoredNoteSchema,
  MicrosoftGraphPrivacySchema,
  MicrosoftGraphSubjectRightsRequestCollectionResponseSchema,
  MicrosoftGraphSubjectRightsRequestSchema,
  MicrosoftGraphTeamSchema,
} from '../components'

const t = initTRPC.create()

export const privacyRouter = t.router({
  getPrivacy: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.literal('subjectRightsRequests')),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'subjectRightsRequests'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPrivacySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacy: t.procedure
    .input(MicrosoftGraphPrivacySchema)
    .output(MicrosoftGraphPrivacySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequests: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignedTo',
                'assignedTo desc',
                'closedDateTime',
                'closedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'dataSubject',
                'dataSubject desc',
                'dataSubjectType',
                'dataSubjectType desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'history',
                'history desc',
                'insight',
                'insight desc',
                'internalDueDateTime',
                'internalDueDateTime desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'regulations',
                'regulations desc',
                'stages',
                'stages desc',
                'status',
                'status desc',
                'type',
                'type desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'assignedTo',
                'closedDateTime',
                'createdBy',
                'createdDateTime',
                'dataSubject',
                'dataSubjectType',
                'description',
                'displayName',
                'history',
                'insight',
                'internalDueDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'regulations',
                'stages',
                'status',
                'type',
                'notes',
                'team',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'notes', 'team'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphSubjectRightsRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequests: t.procedure
    .input(MicrosoftGraphSubjectRightsRequestSchema)
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'assignedTo',
                'closedDateTime',
                'createdBy',
                'createdDateTime',
                'dataSubject',
                'dataSubjectType',
                'description',
                'displayName',
                'history',
                'insight',
                'internalDueDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'regulations',
                'stages',
                'status',
                'type',
                'notes',
                'team',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'notes', 'team'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(v.object({ 'subjectRightsRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        body: MicrosoftGraphSubjectRightsRequestSchema,
      }),
    )
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment: t.procedure
    .input(v.object({ 'subjectRightsRequest-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport: t.procedure
    .input(v.object({ 'subjectRightsRequest-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'author',
                'author desc',
                'content',
                'content desc',
                'createdDateTime',
                'createdDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'author', 'content', 'createdDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAuthoredNoteCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      v.object({ 'subjectRightsRequest-id': v.string(), body: MicrosoftGraphAuthoredNoteSchema }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        'authoredNote-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'author', 'content', 'createdDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(v.object({ 'subjectRightsRequest-id': v.string(), 'authoredNote-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        'authoredNote-id': v.string(),
        body: MicrosoftGraphAuthoredNoteSchema,
      }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam: t.procedure
    .input(
      v.object({
        'subjectRightsRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'classification',
                'createdDateTime',
                'description',
                'displayName',
                'funSettings',
                'guestSettings',
                'internalId',
                'isArchived',
                'memberSettings',
                'messagingSettings',
                'specialization',
                'summary',
                'tenantId',
                'visibility',
                'webUrl',
                'allChannels',
                'channels',
                'group',
                'incomingChannels',
                'installedApps',
                'members',
                'operations',
                'photo',
                'primaryChannel',
                'tags',
                'template',
                'schedule',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'allChannels',
                'channels',
                'group',
                'incomingChannels',
                'installedApps',
                'members',
                'operations',
                'photo',
                'primaryChannel',
                'tags',
                'template',
                'schedule',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

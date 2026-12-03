import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.literal('subjectRightsRequests'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'subjectRightsRequests']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'notes', 'team']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'notes', 'team']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(z.object({ 'subjectRightsRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        body: MicrosoftGraphSubjectRightsRequestSchema,
      }),
    )
    .output(MicrosoftGraphSubjectRightsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment: t.procedure
    .input(z.object({ 'subjectRightsRequest-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport: t.procedure
    .input(z.object({ 'subjectRightsRequest-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'author',
              'author desc',
              'content',
              'content desc',
              'createdDateTime',
              'createdDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'author', 'content', 'createdDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAuthoredNoteCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      z.object({ 'subjectRightsRequest-id': z.string(), body: MicrosoftGraphAuthoredNoteSchema }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        'authoredNote-id': z.string(),
        $select: z
          .array(z.enum(['id', 'author', 'content', 'createdDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(z.object({ 'subjectRightsRequest-id': z.string(), 'authoredNote-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        'authoredNote-id': z.string(),
        body: MicrosoftGraphAuthoredNoteSchema,
      }),
    )
    .output(MicrosoftGraphAuthoredNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam: t.procedure
    .input(
      z.object({
        'subjectRightsRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

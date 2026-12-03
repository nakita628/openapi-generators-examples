import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literal('subjectRightsRequests')).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'subjectRightsRequests'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrivacySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacy: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPrivacySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPrivacySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'notes', 'team'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubjectRightsRequestCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequests: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSubjectRightsRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubjectRightsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'notes', 'team'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubjectRightsRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subjectRightsRequest-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          body: MicrosoftGraphSubjectRightsRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubjectRightsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subjectRightsRequest-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subjectRightsRequest-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'author',
                'author desc',
                'content',
                'content desc',
                'createdDateTime',
                'createdDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'author', 'content', 'createdDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthoredNoteCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          body: MicrosoftGraphAuthoredNoteSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthoredNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          'authoredNote-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'author', 'content', 'createdDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthoredNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          'authoredNote-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          'authoredNote-id': Schema.String,
          body: MicrosoftGraphAuthoredNoteSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuthoredNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subjectRightsRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAdministrativeUnitSchema,
  MicrosoftGraphEducationAssignmentCollectionResponseSchema,
  MicrosoftGraphEducationAssignmentDefaultsSchema,
  MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema,
  MicrosoftGraphEducationAssignmentResourceSchema,
  MicrosoftGraphEducationAssignmentSchema,
  MicrosoftGraphEducationAssignmentSettingsSchema,
  MicrosoftGraphEducationCategoryCollectionResponseSchema,
  MicrosoftGraphEducationCategorySchema,
  MicrosoftGraphEducationClassCollectionResponseSchema,
  MicrosoftGraphEducationClassSchema,
  MicrosoftGraphEducationOutcomeCollectionResponseSchema,
  MicrosoftGraphEducationOutcomeSchema,
  MicrosoftGraphEducationRootSchema,
  MicrosoftGraphEducationRubricCollectionResponseSchema,
  MicrosoftGraphEducationRubricSchema,
  MicrosoftGraphEducationSchoolCollectionResponseSchema,
  MicrosoftGraphEducationSchoolSchema,
  MicrosoftGraphEducationSubmissionCollectionResponseSchema,
  MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
  MicrosoftGraphEducationSubmissionResourceSchema,
  MicrosoftGraphEducationSubmissionSchema,
  MicrosoftGraphEducationUserCollectionResponseSchema,
  MicrosoftGraphEducationUserSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const educationRouter = t.router({
  getEducation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['classes', 'me', 'schools', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'classes', 'me', 'schools', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducation: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClasses: t.procedure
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClasses: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesCount: t.procedure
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
  getEducationClassesMicrosoftGraphDelta: t.procedure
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
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationClassSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationClass-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          body: MicrosoftGraphEducationClassSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          body: MicrosoftGraphEducationCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationCategorySchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationCategory-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationCategory-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationCategory-id': Schema.String,
          body: MicrosoftGraphEducationCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'dueTime',
                'notificationChannelUrl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentDefaultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationClass-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentDefaultsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentDefaultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'submissionAnimationDisabled'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationClass-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentSettingsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
                'addedStudentAction',
                'addedStudentAction desc',
                'addToCalendarAction',
                'addToCalendarAction desc',
                'allowLateSubmissions',
                'allowLateSubmissions desc',
                'allowStudentsToAddResourcesToSubmission',
                'allowStudentsToAddResourcesToSubmission desc',
                'assignDateTime',
                'assignDateTime desc',
                'assignedDateTime',
                'assignedDateTime desc',
                'assignTo',
                'assignTo desc',
                'classId',
                'classId desc',
                'closeDateTime',
                'closeDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'dueDateTime',
                'dueDateTime desc',
                'feedbackResourcesFolderUrl',
                'feedbackResourcesFolderUrl desc',
                'grading',
                'grading desc',
                'instructions',
                'instructions desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'notificationChannelUrl',
                'notificationChannelUrl desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'status',
                'status desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'categories', 'resources', 'rubric', 'submissions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'addedStudentAction',
                'addedStudentAction desc',
                'addToCalendarAction',
                'addToCalendarAction desc',
                'allowLateSubmissions',
                'allowLateSubmissions desc',
                'allowStudentsToAddResourcesToSubmission',
                'allowStudentsToAddResourcesToSubmission desc',
                'assignDateTime',
                'assignDateTime desc',
                'assignedDateTime',
                'assignedDateTime desc',
                'assignTo',
                'assignTo desc',
                'classId',
                'classId desc',
                'closeDateTime',
                'closeDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'dueDateTime',
                'dueDateTime desc',
                'feedbackResourcesFolderUrl',
                'feedbackResourcesFolderUrl desc',
                'grading',
                'grading desc',
                'instructions',
                'instructions desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'notificationChannelUrl',
                'notificationChannelUrl desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'status',
                'status desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'categories', 'resources', 'rubric', 'submissions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseDeltaFunctionResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphEducationCategorySchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationCategory-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
                'distributeForStudentWork',
                'distributeForStudentWork desc',
                'resource',
                'resource desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'distributeForStudentWork', 'resource'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'distributeForStudentWork', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
            body: MicrosoftGraphEducationAssignmentResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationRubricSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
          '@odata.type': Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
                'reassignedBy',
                'reassignedBy desc',
                'reassignedDateTime',
                'reassignedDateTime desc',
                'recipient',
                'recipient desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'returnedBy',
                'returnedBy desc',
                'returnedDateTime',
                'returnedDateTime desc',
                'status',
                'status desc',
                'submittedBy',
                'submittedBy desc',
                'submittedDateTime',
                'submittedDateTime desc',
                'unsubmittedBy',
                'unsubmittedBy desc',
                'unsubmittedDateTime',
                'unsubmittedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'reassignedBy',
                'reassignedDateTime',
                'recipient',
                'resourcesFolderUrl',
                'returnedBy',
                'returnedDateTime',
                'status',
                'submittedBy',
                'submittedDateTime',
                'unsubmittedBy',
                'unsubmittedDateTime',
                'outcomes',
                'resources',
                'submittedResources',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'outcomes', 'resources', 'submittedResources']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'reassignedBy',
                  'reassignedDateTime',
                  'recipient',
                  'resourcesFolderUrl',
                  'returnedBy',
                  'returnedDateTime',
                  'status',
                  'submittedBy',
                  'submittedDateTime',
                  'unsubmittedBy',
                  'unsubmittedDateTime',
                  'outcomes',
                  'resources',
                  'submittedResources',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'outcomes', 'resources', 'submittedResources']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'lastModifiedBy',
                  'lastModifiedBy desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'lastModifiedBy', 'lastModifiedDateTime'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationOutcomeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'lastModifiedBy', 'lastModifiedDateTime'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
            body: MicrosoftGraphEducationOutcomeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'assignmentResourceUrl',
                  'assignmentResourceUrl desc',
                  'resource',
                  'resource desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'assignmentResourceUrl',
                  'assignmentResourceUrl desc',
                  'resource',
                  'resource desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationClass-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'assignedLabels',
                'assignedLicenses',
                'classification',
                'createdDateTime',
                'description',
                'displayName',
                'expirationDateTime',
                'groupTypes',
                'hasMembersWithLicenseErrors',
                'isAssignableToRole',
                'licenseProcessingState',
                'mail',
                'mailEnabled',
                'mailNickname',
                'membershipRule',
                'membershipRuleProcessingState',
                'onPremisesDomainName',
                'onPremisesLastSyncDateTime',
                'onPremisesNetBiosName',
                'onPremisesProvisioningErrors',
                'onPremisesSamAccountName',
                'onPremisesSecurityIdentifier',
                'onPremisesSyncEnabled',
                'preferredDataLocation',
                'preferredLanguage',
                'proxyAddresses',
                'renewedDateTime',
                'securityEnabled',
                'securityIdentifier',
                'theme',
                'visibility',
                'allowExternalSenders',
                'autoSubscribeNewMembers',
                'hideFromAddressLists',
                'hideFromOutlookClients',
                'isSubscribedByMail',
                'unseenCount',
                'isArchived',
                'appRoleAssignments',
                'createdOnBehalfOf',
                'memberOf',
                'members',
                'membersWithLicenseErrors',
                'owners',
                'permissionGrants',
                'settings',
                'transitiveMemberOf',
                'transitiveMembers',
                'acceptedSenders',
                'calendar',
                'calendarView',
                'conversations',
                'events',
                'rejectedSenders',
                'threads',
                'drive',
                'drives',
                'sites',
                'extensions',
                'groupLifecyclePolicies',
                'planner',
                'onenote',
                'photo',
                'photos',
                'team',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignments',
                'createdOnBehalfOf',
                'memberOf',
                'members',
                'membersWithLicenseErrors',
                'owners',
                'permissionGrants',
                'settings',
                'transitiveMemberOf',
                'transitiveMembers',
                'acceptedSenders',
                'calendar',
                'calendarView',
                'conversations',
                'events',
                'rejectedSenders',
                'threads',
                'drive',
                'drives',
                'sites',
                'extensions',
                'groupLifecyclePolicies',
                'planner',
                'onenote',
                'photo',
                'photos',
                'team',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdMembersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdMembersEducationUserIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationUser-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'address',
                'address desc',
                'createdBy',
                'createdBy desc',
                'externalId',
                'externalId desc',
                'externalPrincipalId',
                'externalPrincipalId desc',
                'fax',
                'fax desc',
                'highestGrade',
                'highestGrade desc',
                'lowestGrade',
                'lowestGrade desc',
                'phone',
                'phone desc',
                'principalEmail',
                'principalEmail desc',
                'principalName',
                'principalName desc',
                'schoolNumber',
                'schoolNumber desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchoolsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchoolsEducationSchoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationSchool-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdTeachersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdTeachersEducationUserIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          'educationUser-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEducationMe: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignments: t.procedure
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
                'addedStudentAction',
                'addedStudentAction desc',
                'addToCalendarAction',
                'addToCalendarAction desc',
                'allowLateSubmissions',
                'allowLateSubmissions desc',
                'allowStudentsToAddResourcesToSubmission',
                'allowStudentsToAddResourcesToSubmission desc',
                'assignDateTime',
                'assignDateTime desc',
                'assignedDateTime',
                'assignedDateTime desc',
                'assignTo',
                'assignTo desc',
                'classId',
                'classId desc',
                'closeDateTime',
                'closeDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'dueDateTime',
                'dueDateTime desc',
                'feedbackResourcesFolderUrl',
                'feedbackResourcesFolderUrl desc',
                'grading',
                'grading desc',
                'instructions',
                'instructions desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'notificationChannelUrl',
                'notificationChannelUrl desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'status',
                'status desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'categories', 'resources', 'rubric', 'submissions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsCount: t.procedure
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
  getEducationMeAssignmentsMicrosoftGraphDelta: t.procedure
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
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'addedStudentAction',
                'addedStudentAction desc',
                'addToCalendarAction',
                'addToCalendarAction desc',
                'allowLateSubmissions',
                'allowLateSubmissions desc',
                'allowStudentsToAddResourcesToSubmission',
                'allowStudentsToAddResourcesToSubmission desc',
                'assignDateTime',
                'assignDateTime desc',
                'assignedDateTime',
                'assignedDateTime desc',
                'assignTo',
                'assignTo desc',
                'classId',
                'classId desc',
                'closeDateTime',
                'closeDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'dueDateTime',
                'dueDateTime desc',
                'feedbackResourcesFolderUrl',
                'feedbackResourcesFolderUrl desc',
                'grading',
                'grading desc',
                'instructions',
                'instructions desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'notificationChannelUrl',
                'notificationChannelUrl desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'status',
                'status desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'categories', 'resources', 'rubric', 'submissions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationCategorySchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          'educationCategory-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphPublish: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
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
                'distributeForStudentWork',
                'distributeForStudentWork desc',
                'resource',
                'resource desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'distributeForStudentWork', 'resource'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          'educationAssignmentResource-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'distributeForStudentWork', 'resource'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
            body: MicrosoftGraphEducationAssignmentResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationRubricSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
          '@odata.type': Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationAssignment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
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
                'reassignedBy',
                'reassignedBy desc',
                'reassignedDateTime',
                'reassignedDateTime desc',
                'recipient',
                'recipient desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'returnedBy',
                'returnedBy desc',
                'returnedDateTime',
                'returnedDateTime desc',
                'status',
                'status desc',
                'submittedBy',
                'submittedBy desc',
                'submittedDateTime',
                'submittedDateTime desc',
                'unsubmittedBy',
                'unsubmittedBy desc',
                'unsubmittedDateTime',
                'unsubmittedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'reassignedBy',
                'reassignedDateTime',
                'recipient',
                'resourcesFolderUrl',
                'returnedBy',
                'returnedDateTime',
                'status',
                'submittedBy',
                'submittedDateTime',
                'unsubmittedBy',
                'unsubmittedDateTime',
                'outcomes',
                'resources',
                'submittedResources',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'outcomes', 'resources', 'submittedResources']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          'educationSubmission-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'reassignedBy',
                'reassignedDateTime',
                'recipient',
                'resourcesFolderUrl',
                'returnedBy',
                'returnedDateTime',
                'status',
                'submittedBy',
                'submittedDateTime',
                'unsubmittedBy',
                'unsubmittedDateTime',
                'outcomes',
                'resources',
                'submittedResources',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'outcomes', 'resources', 'submittedResources']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          'educationSubmission-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationAssignment-id': Schema.String,
          'educationSubmission-id': Schema.String,
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'lastModifiedBy',
                  'lastModifiedBy desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'lastModifiedBy', 'lastModifiedDateTime'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationOutcomeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'lastModifiedBy', 'lastModifiedDateTime'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
            body: MicrosoftGraphEducationOutcomeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'assignmentResourceUrl',
                  'assignmentResourceUrl desc',
                  'resource',
                  'resource desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'assignmentResourceUrl',
                  'assignmentResourceUrl desc',
                  'resource',
                  'resource desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeClasses: t.procedure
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeClassesCount: t.procedure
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
  getEducationMeClassesEducationClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubrics: t.procedure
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'grading',
                'grading desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'levels',
                'levels desc',
                'qualities',
                'qualities desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeRubrics: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubricsCount: t.procedure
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
  getEducationMeRubricsEducationRubricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationRubric-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeRubricsEducationRubricId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationRubric-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeRubricsEducationRubricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationRubric-id': Schema.String,
          body: MicrosoftGraphEducationRubricSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchools: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'address',
                'address desc',
                'createdBy',
                'createdBy desc',
                'externalId',
                'externalId desc',
                'externalPrincipalId',
                'externalPrincipalId desc',
                'fax',
                'fax desc',
                'highestGrade',
                'highestGrade desc',
                'lowestGrade',
                'lowestGrade desc',
                'phone',
                'phone desc',
                'principalEmail',
                'principalEmail desc',
                'principalName',
                'principalName desc',
                'schoolNumber',
                'schoolNumber desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchoolsCount: t.procedure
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
  getEducationMeSchoolsEducationSchoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClasses: t.procedure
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClassesCount: t.procedure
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
  getEducationMeTaughtClassesEducationClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'ageGroup',
                'assignedLicenses',
                'assignedPlans',
                'authorizationInfo',
                'businessPhones',
                'city',
                'companyName',
                'consentProvidedForMinor',
                'country',
                'createdDateTime',
                'creationType',
                'department',
                'displayName',
                'employeeHireDate',
                'employeeId',
                'employeeLeaveDateTime',
                'employeeOrgData',
                'employeeType',
                'externalUserState',
                'externalUserStateChangeDateTime',
                'faxNumber',
                'givenName',
                'identities',
                'imAddresses',
                'isResourceAccount',
                'jobTitle',
                'lastPasswordChangeDateTime',
                'legalAgeGroupClassification',
                'licenseAssignmentStates',
                'mail',
                'mailNickname',
                'mobilePhone',
                'officeLocation',
                'onPremisesDistinguishedName',
                'onPremisesDomainName',
                'onPremisesExtensionAttributes',
                'onPremisesImmutableId',
                'onPremisesLastSyncDateTime',
                'onPremisesProvisioningErrors',
                'onPremisesSamAccountName',
                'onPremisesSecurityIdentifier',
                'onPremisesSyncEnabled',
                'onPremisesUserPrincipalName',
                'otherMails',
                'passwordPolicies',
                'passwordProfile',
                'postalCode',
                'preferredDataLocation',
                'preferredLanguage',
                'provisionedPlans',
                'proxyAddresses',
                'securityIdentifier',
                'showInAddressList',
                'signInSessionsValidFromDateTime',
                'state',
                'streetAddress',
                'surname',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'mailboxSettings',
                'deviceEnrollmentLimit',
                'aboutMe',
                'birthday',
                'hireDate',
                'interests',
                'mySite',
                'pastProjects',
                'preferredName',
                'responsibilities',
                'schools',
                'skills',
                'appRoleAssignments',
                'createdObjects',
                'directReports',
                'licenseDetails',
                'manager',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedDevices',
                'ownedObjects',
                'registeredDevices',
                'scopedRoleMemberOf',
                'transitiveMemberOf',
                'calendar',
                'calendarGroups',
                'calendars',
                'calendarView',
                'contactFolders',
                'contacts',
                'events',
                'inferenceClassification',
                'mailFolders',
                'messages',
                'outlook',
                'people',
                'drive',
                'drives',
                'followedSites',
                'extensions',
                'agreementAcceptances',
                'managedDevices',
                'managedAppRegistrations',
                'deviceManagementTroubleshootingEvents',
                'planner',
                'insights',
                'settings',
                'onenote',
                'photo',
                'photos',
                'activities',
                'onlineMeetings',
                'presence',
                'authentication',
                'chats',
                'joinedTeams',
                'teamwork',
                'todo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignments',
                'createdObjects',
                'directReports',
                'licenseDetails',
                'manager',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedDevices',
                'ownedObjects',
                'registeredDevices',
                'scopedRoleMemberOf',
                'transitiveMemberOf',
                'calendar',
                'calendarGroups',
                'calendars',
                'calendarView',
                'contactFolders',
                'contacts',
                'events',
                'inferenceClassification',
                'mailFolders',
                'messages',
                'outlook',
                'people',
                'drive',
                'drives',
                'followedSites',
                'extensions',
                'agreementAcceptances',
                'managedDevices',
                'managedAppRegistrations',
                'deviceManagementTroubleshootingEvents',
                'planner',
                'insights',
                'settings',
                'onenote',
                'photo',
                'photos',
                'activities',
                'onlineMeetings',
                'presence',
                'authentication',
                'chats',
                'joinedTeams',
                'teamwork',
                'todo',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchools: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'address',
                'address desc',
                'createdBy',
                'createdBy desc',
                'externalId',
                'externalId desc',
                'externalPrincipalId',
                'externalPrincipalId desc',
                'fax',
                'fax desc',
                'highestGrade',
                'highestGrade desc',
                'lowestGrade',
                'lowestGrade desc',
                'phone',
                'phone desc',
                'principalEmail',
                'principalEmail desc',
                'principalName',
                'principalName desc',
                'schoolNumber',
                'schoolNumber desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchools: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsCount: t.procedure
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
  getEducationSchoolsMicrosoftGraphDelta: t.procedure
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
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'address',
                'address desc',
                'createdBy',
                'createdBy desc',
                'externalId',
                'externalId desc',
                'externalPrincipalId',
                'externalPrincipalId desc',
                'fax',
                'fax desc',
                'highestGrade',
                'highestGrade desc',
                'lowestGrade',
                'lowestGrade desc',
                'phone',
                'phone desc',
                'principalEmail',
                'principalEmail desc',
                'principalName',
                'principalName desc',
                'schoolNumber',
                'schoolNumber desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationSchoolSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationSchool-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationSchoolsEducationSchoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          body: MicrosoftGraphEducationSchoolSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdAdministrativeUnit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'description',
                'displayName',
                'visibility',
                'members',
                'scopedRoleMembers',
                'extensions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'members', 'scopedRoleMembers', 'extensions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAdministrativeUnitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationSchoolsEducationSchoolIdAdministrativeUnit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          body: MicrosoftGraphAdministrativeUnitSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAdministrativeUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClassesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClassesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchoolsEducationSchoolIdClassesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolIdClassesEducationClassIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          'educationClass-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchoolsEducationSchoolIdUsersRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolIdUsersEducationUserIdRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationSchool-id': Schema.String,
          'educationUser-id': Schema.String,
          '@id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsers: t.procedure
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
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsers: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersCount: t.procedure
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
  getEducationUsersMicrosoftGraphDelta: t.procedure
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
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'relatedContacts',
                'relatedContacts desc',
                'accountEnabled',
                'accountEnabled desc',
                'assignedLicenses',
                'assignedLicenses desc',
                'assignedPlans',
                'assignedPlans desc',
                'businessPhones',
                'businessPhones desc',
                'createdBy',
                'createdBy desc',
                'department',
                'department desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'givenName',
                'givenName desc',
                'mail',
                'mail desc',
                'mailingAddress',
                'mailingAddress desc',
                'mailNickname',
                'mailNickname desc',
                'middleName',
                'middleName desc',
                'mobilePhone',
                'mobilePhone desc',
                'officeLocation',
                'officeLocation desc',
                'onPremisesInfo',
                'onPremisesInfo desc',
                'passwordPolicies',
                'passwordPolicies desc',
                'passwordProfile',
                'passwordProfile desc',
                'preferredLanguage',
                'preferredLanguage desc',
                'primaryRole',
                'primaryRole desc',
                'provisionedPlans',
                'provisionedPlans desc',
                'refreshTokensValidFromDateTime',
                'refreshTokensValidFromDateTime desc',
                'residenceAddress',
                'residenceAddress desc',
                'showInAddressList',
                'showInAddressList desc',
                'student',
                'student desc',
                'surname',
                'surname desc',
                'teacher',
                'teacher desc',
                'usageLocation',
                'usageLocation desc',
                'userPrincipalName',
                'userPrincipalName desc',
                'userType',
                'userType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphEducationUserSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'relatedContacts',
                'accountEnabled',
                'assignedLicenses',
                'assignedPlans',
                'businessPhones',
                'createdBy',
                'department',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'givenName',
                'mail',
                'mailingAddress',
                'mailNickname',
                'middleName',
                'mobilePhone',
                'officeLocation',
                'onPremisesInfo',
                'passwordPolicies',
                'passwordProfile',
                'preferredLanguage',
                'primaryRole',
                'provisionedPlans',
                'refreshTokensValidFromDateTime',
                'residenceAddress',
                'showInAddressList',
                'student',
                'surname',
                'teacher',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'rubrics',
                'classes',
                'schools',
                'taughtClasses',
                'user',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'educationUser-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          body: MicrosoftGraphEducationUserSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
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
                'addedStudentAction',
                'addedStudentAction desc',
                'addToCalendarAction',
                'addToCalendarAction desc',
                'allowLateSubmissions',
                'allowLateSubmissions desc',
                'allowStudentsToAddResourcesToSubmission',
                'allowStudentsToAddResourcesToSubmission desc',
                'assignDateTime',
                'assignDateTime desc',
                'assignedDateTime',
                'assignedDateTime desc',
                'assignTo',
                'assignTo desc',
                'classId',
                'classId desc',
                'closeDateTime',
                'closeDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'dueDateTime',
                'dueDateTime desc',
                'feedbackResourcesFolderUrl',
                'feedbackResourcesFolderUrl desc',
                'grading',
                'grading desc',
                'instructions',
                'instructions desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'notificationChannelUrl',
                'notificationChannelUrl desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'status',
                'status desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'categories', 'resources', 'rubric', 'submissions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'addedStudentAction',
                'addedStudentAction desc',
                'addToCalendarAction',
                'addToCalendarAction desc',
                'allowLateSubmissions',
                'allowLateSubmissions desc',
                'allowStudentsToAddResourcesToSubmission',
                'allowStudentsToAddResourcesToSubmission desc',
                'assignDateTime',
                'assignDateTime desc',
                'assignedDateTime',
                'assignedDateTime desc',
                'assignTo',
                'assignTo desc',
                'classId',
                'classId desc',
                'closeDateTime',
                'closeDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'dueDateTime',
                'dueDateTime desc',
                'feedbackResourcesFolderUrl',
                'feedbackResourcesFolderUrl desc',
                'grading',
                'grading desc',
                'instructions',
                'instructions desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'notificationChannelUrl',
                'notificationChannelUrl desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'status',
                'status desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEducationAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'addedStudentAction',
                'addToCalendarAction',
                'allowLateSubmissions',
                'allowStudentsToAddResourcesToSubmission',
                'assignDateTime',
                'assignedDateTime',
                'assignTo',
                'classId',
                'closeDateTime',
                'createdBy',
                'createdDateTime',
                'displayName',
                'dueDateTime',
                'feedbackResourcesFolderUrl',
                'grading',
                'instructions',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'notificationChannelUrl',
                'resourcesFolderUrl',
                'status',
                'webUrl',
                'categories',
                'resources',
                'rubric',
                'submissions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'categories', 'resources', 'rubric', 'submissions']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
              Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StringCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'displayName'])).check(Schema.isUnique()),
            ),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'id desc', 'displayName', 'displayName desc']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseDeltaFunctionResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphEducationCategorySchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationCategory-id': Schema.String,
            '@id': Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationAssignmentSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
                'distributeForStudentWork',
                'distributeForStudentWork desc',
                'resource',
                'resource desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'distributeForStudentWork', 'resource'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'distributeForStudentWork', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationAssignmentResource-id': Schema.String,
            body: MicrosoftGraphEducationAssignmentResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationAssignmentResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationRubricSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          '@odata.id': Schema.optionalKey(Schema.String),
          '@odata.type': Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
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
                'reassignedBy',
                'reassignedBy desc',
                'reassignedDateTime',
                'reassignedDateTime desc',
                'recipient',
                'recipient desc',
                'resourcesFolderUrl',
                'resourcesFolderUrl desc',
                'returnedBy',
                'returnedBy desc',
                'returnedDateTime',
                'returnedDateTime desc',
                'status',
                'status desc',
                'submittedBy',
                'submittedBy desc',
                'submittedDateTime',
                'submittedDateTime desc',
                'unsubmittedBy',
                'unsubmittedBy desc',
                'unsubmittedDateTime',
                'unsubmittedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'reassignedBy',
                'reassignedDateTime',
                'recipient',
                'resourcesFolderUrl',
                'returnedBy',
                'returnedDateTime',
                'status',
                'submittedBy',
                'submittedDateTime',
                'unsubmittedBy',
                'unsubmittedDateTime',
                'outcomes',
                'resources',
                'submittedResources',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'outcomes', 'resources', 'submittedResources']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationAssignment-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'reassignedBy',
                  'reassignedDateTime',
                  'recipient',
                  'resourcesFolderUrl',
                  'returnedBy',
                  'returnedDateTime',
                  'status',
                  'submittedBy',
                  'submittedDateTime',
                  'unsubmittedBy',
                  'unsubmittedDateTime',
                  'outcomes',
                  'resources',
                  'submittedResources',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'outcomes', 'resources', 'submittedResources']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Union([MicrosoftGraphEducationSubmissionSchema, Schema.NullOr(Schema.Struct({}))]),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'lastModifiedBy',
                  'lastModifiedBy desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'lastModifiedBy', 'lastModifiedDateTime'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationOutcomeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'lastModifiedBy', 'lastModifiedDateTime'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationOutcome-id': Schema.String,
            body: MicrosoftGraphEducationOutcomeSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationOutcomeSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'assignmentResourceUrl',
                  'assignmentResourceUrl desc',
                  'resource',
                  'resource desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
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
                  'assignmentResourceUrl',
                  'assignmentResourceUrl desc',
                  'resource',
                  'resource desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'assignmentResourceUrl', 'resource'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'educationUser-id': Schema.String,
            'educationAssignment-id': Schema.String,
            'educationSubmission-id': Schema.String,
            'educationSubmissionResource-id': Schema.String,
            body: MicrosoftGraphEducationSubmissionResourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSubmissionResourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdClasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdClassesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdClassesEducationClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'grading',
                'grading desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'levels',
                'levels desc',
                'qualities',
                'qualities desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdRubrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          body: MicrosoftGraphEducationRubricSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubricsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationRubric-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'grading',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'levels',
                'qualities',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'educationUser-id': Schema.String, 'educationRubric-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationRubric-id': Schema.String,
          body: MicrosoftGraphEducationRubricSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationRubricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'address',
                'address desc',
                'createdBy',
                'createdBy desc',
                'externalId',
                'externalId desc',
                'externalPrincipalId',
                'externalPrincipalId desc',
                'fax',
                'fax desc',
                'highestGrade',
                'highestGrade desc',
                'lowestGrade',
                'lowestGrade desc',
                'phone',
                'phone desc',
                'principalEmail',
                'principalEmail desc',
                'principalName',
                'principalName desc',
                'schoolNumber',
                'schoolNumber desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchoolsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchoolsEducationSchoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationSchool-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'externalSource',
                'externalSourceDetail',
                'address',
                'createdBy',
                'externalId',
                'externalPrincipalId',
                'fax',
                'highestGrade',
                'lowestGrade',
                'phone',
                'principalEmail',
                'principalName',
                'schoolNumber',
                'administrativeUnit',
                'classes',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'administrativeUnit', 'classes', 'users'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationSchoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClasses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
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
                'classCode',
                'classCode desc',
                'course',
                'course desc',
                'createdBy',
                'createdBy desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'externalId',
                'externalId desc',
                'externalName',
                'externalName desc',
                'externalSource',
                'externalSource desc',
                'externalSourceDetail',
                'externalSourceDetail desc',
                'grade',
                'grade desc',
                'mailNickname',
                'mailNickname desc',
                'term',
                'term desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClassesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClassesEducationClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          'educationClass-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'classCode',
                'course',
                'createdBy',
                'description',
                'displayName',
                'externalId',
                'externalName',
                'externalSource',
                'externalSourceDetail',
                'grade',
                'mailNickname',
                'term',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignmentCategories',
                'assignmentDefaults',
                'assignments',
                'assignmentSettings',
                'group',
                'members',
                'schools',
                'teachers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEducationClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'educationUser-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deletedDateTime',
                'accountEnabled',
                'ageGroup',
                'assignedLicenses',
                'assignedPlans',
                'authorizationInfo',
                'businessPhones',
                'city',
                'companyName',
                'consentProvidedForMinor',
                'country',
                'createdDateTime',
                'creationType',
                'department',
                'displayName',
                'employeeHireDate',
                'employeeId',
                'employeeLeaveDateTime',
                'employeeOrgData',
                'employeeType',
                'externalUserState',
                'externalUserStateChangeDateTime',
                'faxNumber',
                'givenName',
                'identities',
                'imAddresses',
                'isResourceAccount',
                'jobTitle',
                'lastPasswordChangeDateTime',
                'legalAgeGroupClassification',
                'licenseAssignmentStates',
                'mail',
                'mailNickname',
                'mobilePhone',
                'officeLocation',
                'onPremisesDistinguishedName',
                'onPremisesDomainName',
                'onPremisesExtensionAttributes',
                'onPremisesImmutableId',
                'onPremisesLastSyncDateTime',
                'onPremisesProvisioningErrors',
                'onPremisesSamAccountName',
                'onPremisesSecurityIdentifier',
                'onPremisesSyncEnabled',
                'onPremisesUserPrincipalName',
                'otherMails',
                'passwordPolicies',
                'passwordProfile',
                'postalCode',
                'preferredDataLocation',
                'preferredLanguage',
                'provisionedPlans',
                'proxyAddresses',
                'securityIdentifier',
                'showInAddressList',
                'signInSessionsValidFromDateTime',
                'state',
                'streetAddress',
                'surname',
                'usageLocation',
                'userPrincipalName',
                'userType',
                'mailboxSettings',
                'deviceEnrollmentLimit',
                'aboutMe',
                'birthday',
                'hireDate',
                'interests',
                'mySite',
                'pastProjects',
                'preferredName',
                'responsibilities',
                'schools',
                'skills',
                'appRoleAssignments',
                'createdObjects',
                'directReports',
                'licenseDetails',
                'manager',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedDevices',
                'ownedObjects',
                'registeredDevices',
                'scopedRoleMemberOf',
                'transitiveMemberOf',
                'calendar',
                'calendarGroups',
                'calendars',
                'calendarView',
                'contactFolders',
                'contacts',
                'events',
                'inferenceClassification',
                'mailFolders',
                'messages',
                'outlook',
                'people',
                'drive',
                'drives',
                'followedSites',
                'extensions',
                'agreementAcceptances',
                'managedDevices',
                'managedAppRegistrations',
                'deviceManagementTroubleshootingEvents',
                'planner',
                'insights',
                'settings',
                'onenote',
                'photo',
                'photos',
                'activities',
                'onlineMeetings',
                'presence',
                'authentication',
                'chats',
                'joinedTeams',
                'teamwork',
                'todo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appRoleAssignments',
                'createdObjects',
                'directReports',
                'licenseDetails',
                'manager',
                'memberOf',
                'oauth2PermissionGrants',
                'ownedDevices',
                'ownedObjects',
                'registeredDevices',
                'scopedRoleMemberOf',
                'transitiveMemberOf',
                'calendar',
                'calendarGroups',
                'calendars',
                'calendarView',
                'contactFolders',
                'contacts',
                'events',
                'inferenceClassification',
                'mailFolders',
                'messages',
                'outlook',
                'people',
                'drive',
                'drives',
                'followedSites',
                'extensions',
                'agreementAcceptances',
                'managedDevices',
                'managedAppRegistrations',
                'deviceManagementTroubleshootingEvents',
                'planner',
                'insights',
                'settings',
                'onenote',
                'photo',
                'photos',
                'activities',
                'onlineMeetings',
                'presence',
                'authentication',
                'chats',
                'joinedTeams',
                'teamwork',
                'todo',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AWSAccountsSchema,
  AWSServicesSchema,
  AssessmentReportDestinationTypeSchema,
  AssociateAssessmentReportEvidenceFolderResponseSchema,
  BatchAssociateAssessmentReportEvidenceResponseSchema,
  BatchCreateDelegationByAssessmentResponseSchema,
  BatchDeleteDelegationByAssessmentResponseSchema,
  BatchDisassociateAssessmentReportEvidenceResponseSchema,
  BatchImportEvidenceToAssessmentControlResponseSchema,
  CreateAssessmentReportResponseSchema,
  CreateAssessmentResponseSchema,
  CreateDelegationRequestSchema,
  DeleteAssessmentReportResponseSchema,
  DeleteAssessmentResponseSchema,
  DisassociateAssessmentReportEvidenceFolderResponseSchema,
  GetAssessmentReportUrlResponseSchema,
  GetAssessmentResponseSchema,
  GetChangeLogsResponseSchema,
  GetEvidenceByEvidenceFolderResponseSchema,
  GetEvidenceFolderResponseSchema,
  GetEvidenceFoldersByAssessmentControlResponseSchema,
  GetEvidenceFoldersByAssessmentResponseSchema,
  GetEvidenceResponseSchema,
  ListAssessmentsResponseSchema,
  ManualEvidenceSchema,
  RoleSchema,
  S3UrlSchema,
  TagValueSchema,
  UUIDSchema,
  UpdateAssessmentControlResponseSchema,
  UpdateAssessmentControlSetStatusResponseSchema,
  UpdateAssessmentResponseSchema,
  UpdateAssessmentStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentsRouter = t.router({
  putAssessmentsAssessmentIdAssociateToAssessmentReport: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        evidenceFolderId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(' The identifier for the folder that the evidence is stored in. '),
        ),
      }),
    )
    .output(AssociateAssessmentReportEvidenceFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdBatchAssociateToAssessmentReport: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        evidenceFolderId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(' The identifier for the folder that the evidence is stored in. '),
        ),
        evidenceIds: v.pipe(
          v.pipe(v.array(UUIDSchema), v.minLength(0), v.maxLength(50)),
          v.description(' The list of evidence identifiers. '),
        ),
      }),
    )
    .output(BatchAssociateAssessmentReportEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdDelegations: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        delegationIds: v.pipe(
          v.pipe(v.array(UUIDSchema), v.minLength(1), v.maxLength(50)),
          v.description(' The identifiers for the delegations. '),
        ),
      }),
    )
    .output(BatchDeleteDelegationByAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdDelegations: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        createDelegationRequests: v.pipe(
          v.pipe(v.array(CreateDelegationRequestSchema), v.minLength(1), v.maxLength(50)),
          v.description(' The API request to batch create delegations in Audit Manager. '),
        ),
      }),
    )
    .output(BatchCreateDelegationByAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        evidenceFolderId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(' The identifier for the folder that the evidence is stored in. '),
        ),
        evidenceIds: v.pipe(
          v.pipe(v.array(UUIDSchema), v.minLength(0), v.maxLength(50)),
          v.description(' The list of evidence identifiers. '),
        ),
      }),
    )
    .output(BatchDisassociateAssessmentReportEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\W\s\S]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(300),
        ),
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        manualEvidence: v.pipe(
          v.pipe(v.array(ManualEvidenceSchema), v.minLength(1), v.maxLength(50)),
          v.description(' The list of manual evidence objects. '),
        ),
      }),
    )
    .output(BatchImportEvidenceToAssessmentControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessments: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.picklist(['ACTIVE', 'INACTIVE']),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        }),
      ),
    )
    .output(ListAssessmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessments: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the assessment to be created. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The optional description of the assessment to be created. '),
          ),
        ),
        assessmentReportsDestination: v.pipe(
          v.partial(
            v.object({
              destinationType: v.intersect([
                AssessmentReportDestinationTypeSchema,
                v.pipe(v.any(), v.description(' The destination type, such as Amazon S3. ')),
              ]),
              destination: v.intersect([
                S3UrlSchema,
                v.pipe(v.any(), v.description(' The destination of the assessment report. ')),
              ]),
            }),
          ),
          v.description(
            ' The location where Audit Manager saves assessment reports for the given assessment. ',
          ),
        ),
        scope: v.pipe(
          v.partial(
            v.object({
              awsAccounts: v.intersect([
                AWSAccountsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
                  ),
                ),
              ]),
              awsServices: v.intersect([
                AWSServicesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The Amazon Web Services services that are included in the scope of the assessment. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
          ),
        ),
        roles: v.pipe(
          v.array(RoleSchema),
          v.description(' The list of roles for the assessment. '),
        ),
        frameworkId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(
            ' The identifier for the framework that the assessment will be created from. ',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags that are associated with the assessment. '),
          ),
        ),
      }),
    )
    .output(CreateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdReports: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-_\.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(300),
          ),
          v.description(' The name of the new assessment report. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The description of the assessment report. '),
          ),
        ),
        queryStatement: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        assessmentName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description(' The name of the assessment to be updated. '),
          ),
        ),
        assessmentDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The description of the assessment. '),
          ),
        ),
        scope: v.pipe(
          v.partial(
            v.object({
              awsAccounts: v.intersect([
                AWSAccountsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
                  ),
                ),
              ]),
              awsServices: v.intersect([
                AWSServicesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The Amazon Web Services services that are included in the scope of the assessment. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
          ),
        ),
        assessmentReportsDestination: v.optional(
          v.pipe(
            v.partial(
              v.object({
                destinationType: v.intersect([
                  AssessmentReportDestinationTypeSchema,
                  v.pipe(v.any(), v.description(' The destination type, such as Amazon S3. ')),
                ]),
                destination: v.intersect([
                  S3UrlSchema,
                  v.pipe(v.any(), v.description(' The destination of the assessment report. ')),
                ]),
              }),
            ),
            v.description(
              ' The location where Audit Manager saves assessment reports for the given assessment. ',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(v.array(RoleSchema), v.description(' The list of roles for the assessment. ')),
        ),
      }),
    )
    .output(UpdateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentsAssessmentId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DeleteAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentsAssessmentIdReportsAssessmentReportId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        assessmentReportId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DeleteAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdDisassociateFromAssessmentReport: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        evidenceFolderId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(' The unique identifier for the folder that the evidence is stored in. '),
        ),
      }),
    )
    .output(DisassociateAssessmentReportEvidenceFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdReportsAssessmentReportIdUrl: t.procedure
    .input(
      v.object({
        assessmentReportId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetAssessmentReportUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdChangelogs: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlSetId: v.optional(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
        ),
        controlId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetChangeLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId:
    t.procedure
      .input(
        v.object({
          assessmentId: v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          controlSetId: v.pipe(
            v.string(),
            v.regex(/^[\w\W\s\S]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(300),
          ),
          evidenceFolderId: v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          evidenceId: v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
        }),
      )
      .output(GetEvidenceResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence:
    t.procedure
      .input(
        v.object({
          assessmentId: v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          controlSetId: v.pipe(
            v.string(),
            v.regex(/^[\w\W\s\S]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(300),
          ),
          evidenceFolderId: v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          nextToken: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9+\/=]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(1000),
            ),
          ),
          maxResults: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
              v.description('Max results in the page.'),
            ),
          ),
        }),
      )
      .output(GetEvidenceByEvidenceFolderResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\W\s\S]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(300),
        ),
        evidenceFolderId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetEvidenceFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdEvidenceFolders: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\W\s\S]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(300),
        ),
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentControlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\W\s\S]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(300),
        ),
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlStatus: v.optional(
          v.pipe(
            v.picklist(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE']),
            v.description(' The status of the control. '),
          ),
        ),
        commentBody: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(500)),
            v.description(' The comment body text for the control. '),
          ),
        ),
      }),
    )
    .output(UpdateAssessmentControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdControlSetsControlSetIdStatus: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        controlSetId: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        status: v.pipe(
          v.picklist(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED']),
          v.description(" The status of the control set that's being updated. "),
        ),
        comment: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(350)),
          v.description(" The comment that's related to the status update. "),
        ),
      }),
    )
    .output(UpdateAssessmentControlSetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdStatus: t.procedure
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description(' The current status of the assessment. '),
        ),
      }),
    )
    .output(UpdateAssessmentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

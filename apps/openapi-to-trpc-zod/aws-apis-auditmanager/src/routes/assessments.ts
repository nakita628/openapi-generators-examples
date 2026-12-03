import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        evidenceFolderId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
      }),
    )
    .output(AssociateAssessmentReportEvidenceFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdBatchAssociateToAssessmentReport: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        evidenceFolderId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
        evidenceIds: z
          .array(UUIDSchema)
          .min(0)
          .max(50)
          .meta({ description: ' The list of evidence identifiers. ' }),
      }),
    )
    .output(BatchAssociateAssessmentReportEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdDelegations: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        delegationIds: z
          .array(UUIDSchema)
          .min(1)
          .max(50)
          .meta({ description: ' The identifiers for the delegations. ' }),
      }),
    )
    .output(BatchDeleteDelegationByAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdDelegations: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        createDelegationRequests: z
          .array(CreateDelegationRequestSchema)
          .min(1)
          .max(50)
          .meta({ description: ' The API request to batch create delegations in Audit Manager. ' }),
      }),
    )
    .output(BatchCreateDelegationByAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        evidenceFolderId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({ description: ' The identifier for the folder that the evidence is stored in. ' }),
        evidenceIds: z
          .array(UUIDSchema)
          .min(0)
          .max(50)
          .meta({ description: ' The list of evidence identifiers. ' }),
      }),
    )
    .output(BatchDisassociateAssessmentReportEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlSetId: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(300),
        controlId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        manualEvidence: z
          .array(ManualEvidenceSchema)
          .min(1)
          .max(50)
          .meta({ description: ' The list of manual evidence objects. ' }),
      }),
    )
    .output(BatchImportEvidenceToAssessmentControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessments: t.procedure
    .input(
      z.object({
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListAssessmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessments: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[^\\]*$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the assessment to be created. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({ description: ' The optional description of the assessment to be created. ' })
          .exactOptional(),
        assessmentReportsDestination: z
          .object({
            destinationType: z
              .intersection(
                AssessmentReportDestinationTypeSchema,
                z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
              )
              .exactOptional(),
            destination: z
              .intersection(
                S3UrlSchema,
                z.any().meta({ description: ' The destination of the assessment report. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' The location where Audit Manager saves assessment reports for the given assessment. ',
          }),
        scope: z
          .object({
            awsAccounts: z
              .intersection(
                AWSAccountsSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
                  }),
              )
              .exactOptional(),
            awsServices: z
              .intersection(
                AWSServicesSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The Amazon Web Services services that are included in the scope of the assessment. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
          }),
        roles: z.array(RoleSchema).meta({ description: ' The list of roles for the assessment. ' }),
        frameworkId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description:
              ' The identifier for the framework that the assessment will be created from. ',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags that are associated with the assessment. ' })
          .exactOptional(),
      }),
    )
    .output(CreateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdReports: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        name: z
          .string()
          .regex(/^[a-zA-Z0-9-_\.]+$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the new assessment report. ' }),
        description: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({ description: ' The description of the assessment report. ' })
          .exactOptional(),
        queryStatement: z
          .string()
          .regex(/\(\?s\).*/)
          .min(1)
          .max(10000)
          .meta({
            description:
              '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(GetAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        assessmentName: z
          .string()
          .regex(/^[^\\]*$/)
          .min(1)
          .max(300)
          .meta({ description: ' The name of the assessment to be updated. ' })
          .exactOptional(),
        assessmentDescription: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(1000)
          .meta({ description: ' The description of the assessment. ' })
          .exactOptional(),
        scope: z
          .object({
            awsAccounts: z
              .intersection(
                AWSAccountsSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
                  }),
              )
              .exactOptional(),
            awsServices: z
              .intersection(
                AWSServicesSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The Amazon Web Services services that are included in the scope of the assessment. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
          }),
        assessmentReportsDestination: z
          .object({
            destinationType: z
              .intersection(
                AssessmentReportDestinationTypeSchema,
                z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
              )
              .exactOptional(),
            destination: z
              .intersection(
                S3UrlSchema,
                z.any().meta({ description: ' The destination of the assessment report. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' The location where Audit Manager saves assessment reports for the given assessment. ',
          })
          .exactOptional(),
        roles: z
          .array(RoleSchema)
          .meta({ description: ' The list of roles for the assessment. ' })
          .exactOptional(),
      }),
    )
    .output(UpdateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentsAssessmentId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(DeleteAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentsAssessmentIdReportsAssessmentReportId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        assessmentReportId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(DeleteAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdDisassociateFromAssessmentReport: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        evidenceFolderId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .meta({
            description: ' The unique identifier for the folder that the evidence is stored in. ',
          }),
      }),
    )
    .output(DisassociateAssessmentReportEvidenceFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdReportsAssessmentReportIdUrl: t.procedure
    .input(
      z.object({
        assessmentReportId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(GetAssessmentReportUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdChangelogs: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlSetId: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(300)
          .exactOptional(),
        controlId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(GetChangeLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId:
    t.procedure
      .input(
        z.object({
          assessmentId: z
            .string()
            .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .length(36),
          controlSetId: z
            .string()
            .regex(/^[\w\W\s\S]*$/)
            .min(1)
            .max(300),
          evidenceFolderId: z
            .string()
            .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .length(36),
          evidenceId: z
            .string()
            .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .length(36),
        }),
      )
      .output(GetEvidenceResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence:
    t.procedure
      .input(
        z.object({
          assessmentId: z
            .string()
            .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .length(36),
          controlSetId: z
            .string()
            .regex(/^[\w\W\s\S]*$/)
            .min(1)
            .max(300),
          evidenceFolderId: z
            .string()
            .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .length(36),
          nextToken: z
            .string()
            .regex(/^[A-Za-z0-9+\/=]*$/)
            .min(1)
            .max(1000)
            .exactOptional(),
          maxResults: z
            .int()
            .min(1)
            .max(1000)
            .meta({ description: 'Max results in the page.' })
            .exactOptional(),
        }),
      )
      .output(GetEvidenceByEvidenceFolderResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlSetId: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(300),
        evidenceFolderId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(GetEvidenceFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdEvidenceFolders: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlSetId: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(300),
        controlId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentControlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlSetId: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .min(1)
          .max(300),
        controlId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlStatus: z
          .enum(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE'])
          .meta({ description: ' The status of the control. ' })
          .exactOptional(),
        commentBody: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(500)
          .meta({ description: ' The comment body text for the control. ' })
          .exactOptional(),
      }),
    )
    .output(UpdateAssessmentControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdControlSetsControlSetIdStatus: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        controlSetId: z.string().regex(/.*/).min(0).max(2048),
        status: z
          .enum(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED'])
          .meta({ description: " The status of the control set that's being updated. " }),
        comment: z
          .string()
          .regex(/^[\w\W\s\S]*$/)
          .max(350)
          .meta({ description: " The comment that's related to the status update. " }),
      }),
    )
    .output(UpdateAssessmentControlSetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdStatus: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: ' The current status of the assessment. ' }),
      }),
    )
    .output(UpdateAssessmentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

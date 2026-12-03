import { os } from '@orpc/server'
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

export const putAssessmentsAssessmentIdAssociateToAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/associateToAssessmentReport',
    description:
      ' Associates an evidence folder to an assessment report in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdBatchAssociateToAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/batchAssociateToAssessmentReport',
    description:
      ' Associates a list of evidence to an assessment report in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentsAssessmentIdDelegations = os
  .route({
    method: 'POST',
    path: '/assessments/{assessmentId}/delegations',
    description: ' Creates a batch of delegations for an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdDelegations = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/delegations',
    description: ' Deletes a batch of delegations for an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/batchDisassociateFromAssessmentReport',
    description: ' Disassociates a list of evidence from an assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence = os
  .route({
    method: 'POST',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence',
    description:
      '<p>Uploads one or more pieces of evidence to a control in an Audit Manager assessment. You can upload manual evidence from any Amazon Simple Storage Service (Amazon S3) bucket by specifying the S3 URI of the evidence. </p> <p>You must upload manual evidence to your S3 bucket before you can upload it to your assessment. For instructions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateBucket.html">CreateBucket</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html">PutObject</a> in the <i>Amazon Simple Storage Service API Reference.</i> </p> <p>The following restrictions apply to this action:</p> <ul> <li> <p>Maximum size of an individual evidence file: 100 MB</p> </li> <li> <p>Number of daily manual evidence uploads per control: 100</p> </li> <li> <p>Supported file formats: See <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/upload-evidence.html#supported-manual-evidence-files">Supported file types for manual evidence</a> in the <i>Audit Manager User Guide</i> </p> </li> </ul> <p>For more information about Audit Manager service restrictions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/service-quotas.html">Quotas and restrictions for Audit Manager</a>.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessments = os
  .route({
    method: 'GET',
    path: '/assessments',
    description: ' Returns a list of current and past assessments from Audit Manager. ',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(ListAssessmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessments = os
  .route({
    method: 'POST',
    path: '/assessments',
    description: ' Creates an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssessmentsAssessmentIdReports = os
  .route({
    method: 'POST',
    path: '/assessments/{assessmentId}/reports',
    description: ' Creates an assessment report for the specified assessment. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentId = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}',
    description: 'Returns an assessment from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
  )
  .output(GetAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentId = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}',
    description: ' Edits an Audit Manager assessment. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssessmentsAssessmentId = os
  .route({
    method: 'DELETE',
    path: '/assessments/{assessmentId}',
    description: ' Deletes an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      assessmentId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36),
    }),
  )
  .output(DeleteAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssessmentsAssessmentIdReportsAssessmentReportId = os
  .route({
    method: 'DELETE',
    path: '/assessments/{assessmentId}/reports/{assessmentReportId}',
    description:
      '<p>Deletes an assessment report in Audit Manager. </p> <p>When you run the <code>DeleteAssessmentReport</code> operation, Audit Manager attempts to delete the following data:</p> <ol> <li> <p>The specified assessment report that’s stored in your S3 bucket</p> </li> <li> <p>The associated metadata that’s stored in Audit Manager</p> </li> </ol> <p>If Audit Manager can’t access the assessment report in your S3 bucket, the report isn’t deleted. In this event, the <code>DeleteAssessmentReport</code> operation doesn’t fail. Instead, it proceeds to delete the associated metadata only. You must then delete the assessment report from the S3 bucket yourself. </p> <p>This scenario happens when Audit Manager receives a <code>403 (Forbidden)</code> or <code>404 (Not Found)</code> error from Amazon S3. To avoid this, make sure that your S3 bucket is available, and that you configured the correct permissions for Audit Manager to delete resources in your S3 bucket. For an example permissions policy that you can use, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/security_iam_id-based-policy-examples.html#full-administrator-access-assessment-report-destination">Assessment report destination permissions</a> in the <i>Audit Manager User Guide</i>. For information about the issues that could cause a <code>403 (Forbidden)</code> or <code>404 (Not Found</code>) error from Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html#ErrorCodeList">List of Error Codes</a> in the <i>Amazon Simple Storage Service API Reference</i>. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdDisassociateFromAssessmentReport = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/disassociateFromAssessmentReport',
    description:
      ' Disassociates an evidence folder from the specified assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdReportsAssessmentReportIdUrl = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/reports/{assessmentReportId}/url',
    description: ' Returns the URL of an assessment report in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdChangelogs = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/changelogs',
    description: ' Returns a list of changelogs from Audit Manager. ',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(GetChangeLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId =
  os
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}',
      description: ' Returns evidence from Audit Manager. ',
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence =
  os
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence',
      description: ' Returns all evidence from a specified evidence folder in Audit Manager. ',
      successDescription: 'Success',
    })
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(GetEvidenceByEvidenceFolderResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}',
    description: ' Returns an evidence folder from the specified assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdEvidenceFolders = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/evidenceFolders',
    description: ' Returns the evidence folders from a specified assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(GetEvidenceFoldersByAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId = os
  .route({
    method: 'GET',
    path: '/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}',
    description:
      ' Returns a list of evidence folders that are associated with a specified control in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(GetEvidenceFoldersByAssessmentControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}',
    description: ' Updates a control within an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdControlSetsControlSetIdStatus = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/controlSets/{controlSetId}/status',
    description: ' Updates the status of a control set in an Audit Manager assessment. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssessmentsAssessmentIdStatus = os
  .route({
    method: 'PUT',
    path: '/assessments/{assessmentId}/status',
    description: ' Updates the status of an assessment in Audit Manager. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

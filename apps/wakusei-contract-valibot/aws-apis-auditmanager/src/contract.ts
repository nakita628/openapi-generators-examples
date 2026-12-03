import { oc } from '@orpc/contract'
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
  ControlMappingSourceSchema,
  CreateAssessmentFrameworkControlSetSchema,
  CreateAssessmentFrameworkResponseSchema,
  CreateAssessmentReportResponseSchema,
  CreateAssessmentResponseSchema,
  CreateControlMappingSourceSchema,
  CreateControlResponseSchema,
  CreateDelegationRequestSchema,
  DeleteAssessmentFrameworkResponseSchema,
  DeleteAssessmentFrameworkShareResponseSchema,
  DeleteAssessmentReportResponseSchema,
  DeleteAssessmentResponseSchema,
  DeleteControlResponseSchema,
  DeleteResourcesSchema,
  DeregisterAccountResponseSchema,
  DeregisterOrganizationAdminAccountResponseSchema,
  DisassociateAssessmentReportEvidenceFolderResponseSchema,
  GetAccountStatusResponseSchema,
  GetAssessmentFrameworkResponseSchema,
  GetAssessmentReportUrlResponseSchema,
  GetAssessmentResponseSchema,
  GetChangeLogsResponseSchema,
  GetControlResponseSchema,
  GetDelegationsResponseSchema,
  GetEvidenceByEvidenceFolderResponseSchema,
  GetEvidenceFolderResponseSchema,
  GetEvidenceFoldersByAssessmentControlResponseSchema,
  GetEvidenceFoldersByAssessmentResponseSchema,
  GetEvidenceResponseSchema,
  GetInsightsByAssessmentResponseSchema,
  GetInsightsResponseSchema,
  GetOrganizationAdminAccountResponseSchema,
  GetServicesInScopeResponseSchema,
  GetSettingsResponseSchema,
  ListAssessmentControlInsightsByControlDomainResponseSchema,
  ListAssessmentFrameworkShareRequestsResponseSchema,
  ListAssessmentFrameworksResponseSchema,
  ListAssessmentReportsResponseSchema,
  ListAssessmentsResponseSchema,
  ListControlDomainInsightsByAssessmentResponseSchema,
  ListControlDomainInsightsResponseSchema,
  ListControlInsightsByControlDomainResponseSchema,
  ListControlsResponseSchema,
  ListKeywordsForDataSourceResponseSchema,
  ListNotificationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ManualEvidenceSchema,
  RegisterAccountResponseSchema,
  RegisterOrganizationAdminAccountResponseSchema,
  RoleSchema,
  S3UrlSchema,
  StartAssessmentFrameworkShareResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UUIDSchema,
  UntagResourceResponseSchema,
  UpdateAssessmentControlResponseSchema,
  UpdateAssessmentControlSetStatusResponseSchema,
  UpdateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentResponseSchema,
  UpdateAssessmentStatusResponseSchema,
  UpdateControlResponseSchema,
  UpdateSettingsResponseSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
} from './components'

export const contract = {
  putAssessmentsAssessmentIdAssociateToAssessmentReport: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/associateToAssessmentReport',
      description:
        ' Associates an evidence folder to an assessment report in an Audit Manager assessment. ',
      successDescription: 'Success',
    })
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
    .output(AssociateAssessmentReportEvidenceFolderResponseSchema),
  putAssessmentsAssessmentIdBatchAssociateToAssessmentReport: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/batchAssociateToAssessmentReport',
      description:
        ' Associates a list of evidence to an assessment report in an Audit Manager assessment. ',
      successDescription: 'Success',
    })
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
    .output(BatchAssociateAssessmentReportEvidenceResponseSchema),
  postAssessmentsAssessmentIdDelegations: oc
    .route({
      method: 'POST',
      path: '/assessments/{assessmentId}/delegations',
      description: ' Creates a batch of delegations for an assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(BatchCreateDelegationByAssessmentResponseSchema),
  putAssessmentsAssessmentIdDelegations: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/delegations',
      description: ' Deletes a batch of delegations for an assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(BatchDeleteDelegationByAssessmentResponseSchema),
  putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/batchDisassociateFromAssessmentReport',
      description: ' Disassociates a list of evidence from an assessment report in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(BatchDisassociateAssessmentReportEvidenceResponseSchema),
  postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence: oc
    .route({
      method: 'POST',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence',
      description:
        '<p>Uploads one or more pieces of evidence to a control in an Audit Manager assessment. You can upload manual evidence from any Amazon Simple Storage Service (Amazon S3) bucket by specifying the S3 URI of the evidence. </p> <p>You must upload manual evidence to your S3 bucket before you can upload it to your assessment. For instructions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateBucket.html">CreateBucket</a> and <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html">PutObject</a> in the <i>Amazon Simple Storage Service API Reference.</i> </p> <p>The following restrictions apply to this action:</p> <ul> <li> <p>Maximum size of an individual evidence file: 100 MB</p> </li> <li> <p>Number of daily manual evidence uploads per control: 100</p> </li> <li> <p>Supported file formats: See <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/upload-evidence.html#supported-manual-evidence-files">Supported file types for manual evidence</a> in the <i>Audit Manager User Guide</i> </p> </li> </ul> <p>For more information about Audit Manager service restrictions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/service-quotas.html">Quotas and restrictions for Audit Manager</a>.</p>',
      successDescription: 'Success',
    })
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
    .output(BatchImportEvidenceToAssessmentControlResponseSchema),
  getAssessments: oc
    .route({
      method: 'GET',
      path: '/assessments',
      description: ' Returns a list of current and past assessments from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListAssessmentsResponseSchema),
  postAssessments: oc
    .route({
      method: 'POST',
      path: '/assessments',
      description: ' Creates an assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(CreateAssessmentResponseSchema),
  postAssessmentFrameworks: oc
    .route({
      method: 'POST',
      path: '/assessmentFrameworks',
      description: ' Creates a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the new custom framework. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' An optional description for the new custom framework. '),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ),
        controlSets: v.pipe(
          v.pipe(v.array(CreateAssessmentFrameworkControlSetSchema), v.minLength(1)),
          v.description(' The control sets that are associated with the framework. '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags that are associated with the framework. '),
          ),
        ),
      }),
    )
    .output(CreateAssessmentFrameworkResponseSchema),
  postAssessmentsAssessmentIdReports: oc
    .route({
      method: 'POST',
      path: '/assessments/{assessmentId}/reports',
      description: ' Creates an assessment report for the specified assessment. ',
      successDescription: 'Success',
    })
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
    .output(CreateAssessmentReportResponseSchema),
  postControls: oc
    .route({
      method: 'POST',
      path: '/controls',
      description: ' Creates a new custom control in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the control. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The description of the control. '),
          ),
        ),
        testingInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The steps to follow to determine if the control is satisfied. '),
          ),
        ),
        actionPlanTitle: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
            v.description(' The title of the action plan for remediating the control. '),
          ),
        ),
        actionPlanInstructions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
          ),
        ),
        controlMappingSources: v.pipe(
          v.pipe(v.array(CreateControlMappingSourceSchema), v.minLength(1)),
          v.description(' The data mapping sources for the control. '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags that are associated with the control. '),
          ),
        ),
      }),
    )
    .output(CreateControlResponseSchema),
  getAssessmentsAssessmentId: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}',
      description: 'Returns an assessment from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetAssessmentResponseSchema),
  putAssessmentsAssessmentId: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}',
      description: ' Edits an Audit Manager assessment. ',
      successDescription: 'Success',
    })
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
    .output(UpdateAssessmentResponseSchema),
  deleteAssessmentsAssessmentId: oc
    .route({
      method: 'DELETE',
      path: '/assessments/{assessmentId}',
      description: ' Deletes an assessment in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DeleteAssessmentResponseSchema),
  getAssessmentFrameworksFrameworkId: oc
    .route({
      method: 'GET',
      path: '/assessmentFrameworks/{frameworkId}',
      description: 'Returns a framework from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetAssessmentFrameworkResponseSchema),
  putAssessmentFrameworksFrameworkId: oc
    .route({
      method: 'PUT',
      path: '/assessmentFrameworks/{frameworkId}',
      description: ' Updates a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the framework to be updated. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' The description of the updated framework. '),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(100)),
            v.description(
              ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
            ),
          ),
        ),
        controlSets: v.pipe(
          v.pipe(v.array(UpdateAssessmentFrameworkControlSetSchema), v.minLength(1)),
          v.description(' The control sets that are associated with the framework. '),
        ),
      }),
    )
    .output(UpdateAssessmentFrameworkResponseSchema),
  deleteAssessmentFrameworksFrameworkId: oc
    .route({
      method: 'DELETE',
      path: '/assessmentFrameworks/{frameworkId}',
      description: ' Deletes a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DeleteAssessmentFrameworkResponseSchema),
  deleteAssessmentFrameworkShareRequestsRequestIdRequestType: oc
    .route({
      method: 'DELETE',
      path: '/assessmentFrameworkShareRequests/{requestId}#requestType',
      description: ' Deletes a share request for a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        requestType: v.picklist(['SENT', 'RECEIVED']),
      }),
    )
    .output(DeleteAssessmentFrameworkShareResponseSchema),
  deleteAssessmentsAssessmentIdReportsAssessmentReportId: oc
    .route({
      method: 'DELETE',
      path: '/assessments/{assessmentId}/reports/{assessmentReportId}',
      description:
        '<p>Deletes an assessment report in Audit Manager. </p> <p>When you run the <code>DeleteAssessmentReport</code> operation, Audit Manager attempts to delete the following data:</p> <ol> <li> <p>The specified assessment report that’s stored in your S3 bucket</p> </li> <li> <p>The associated metadata that’s stored in Audit Manager</p> </li> </ol> <p>If Audit Manager can’t access the assessment report in your S3 bucket, the report isn’t deleted. In this event, the <code>DeleteAssessmentReport</code> operation doesn’t fail. Instead, it proceeds to delete the associated metadata only. You must then delete the assessment report from the S3 bucket yourself. </p> <p>This scenario happens when Audit Manager receives a <code>403 (Forbidden)</code> or <code>404 (Not Found)</code> error from Amazon S3. To avoid this, make sure that your S3 bucket is available, and that you configured the correct permissions for Audit Manager to delete resources in your S3 bucket. For an example permissions policy that you can use, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/security_iam_id-based-policy-examples.html#full-administrator-access-assessment-report-destination">Assessment report destination permissions</a> in the <i>Audit Manager User Guide</i>. For information about the issues that could cause a <code>403 (Forbidden)</code> or <code>404 (Not Found</code>) error from Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html#ErrorCodeList">List of Error Codes</a> in the <i>Amazon Simple Storage Service API Reference</i>. </p>',
      successDescription: 'Success',
    })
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
    .output(DeleteAssessmentReportResponseSchema),
  getControlsControlId: oc
    .route({
      method: 'GET',
      path: '/controls/{controlId}',
      description: ' Returns a control from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetControlResponseSchema),
  putControlsControlId: oc
    .route({
      method: 'PUT',
      path: '/controls/{controlId}',
      description: ' Updates a custom control in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(' The name of the updated control. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The optional description of the control. '),
          ),
        ),
        testingInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(' The steps that you should follow to determine if the control is met. '),
          ),
        ),
        actionPlanTitle: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
            v.description(' The title of the action plan for remediating the control. '),
          ),
        ),
        actionPlanInstructions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
            v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
          ),
        ),
        controlMappingSources: v.pipe(
          v.pipe(v.array(ControlMappingSourceSchema), v.minLength(1)),
          v.description(' The data mapping sources for the control. '),
        ),
      }),
    )
    .output(UpdateControlResponseSchema),
  deleteControlsControlId: oc
    .route({
      method: 'DELETE',
      path: '/controls/{controlId}',
      description: ' Deletes a custom control in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        controlId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(DeleteControlResponseSchema),
  postAccountDeregisterAccount: oc
    .route({
      method: 'POST',
      path: '/account/deregisterAccount',
      description:
        '<p> Deregisters an account in Audit Manager. </p> <note> <p>Before you deregister, you can use the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_UpdateSettings.html">UpdateSettings</a> API operation to set your preferred data retention policy. By default, Audit Manager retains your data. If you want to delete your data, you can use the <code>DeregistrationPolicy</code> attribute to request the deletion of your data. </p> <p>For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>. </p> </note>',
      successDescription: 'Success',
    })
    .output(DeregisterAccountResponseSchema),
  postAccountDeregisterOrganizationAdminAccount: oc
    .route({
      method: 'POST',
      path: '/account/deregisterOrganizationAdminAccount',
      description:
        '<p>Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. </p> <p>When you remove a delegated administrator from your Audit Manager settings, you continue to have access to the evidence that you previously collected under that account. This is also the case when you deregister a delegated administrator from Organizations. However, Audit Manager stops collecting and attaching evidence to that delegated administrator account moving forward.</p> <important> <p>Keep in mind the following cleanup task if you use evidence finder:</p> <p>Before you use your management account to remove a delegated administrator, make sure that the current delegated administrator account signs in to Audit Manager and disables evidence finder first. Disabling evidence finder automatically deletes the event data store that was created in their account when they enabled evidence finder. If this task isn’t completed, the event data store remains in their account. In this case, we recommend that the original delegated administrator goes to CloudTrail Lake and manually <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-eds-disable-termination.html">deletes the event data store</a>.</p> <p>This cleanup task is necessary to ensure that you don\'t end up with multiple event data stores. Audit Manager ignores an unused event data store after you remove or change a delegated administrator account. However, the unused event data store continues to incur storage costs from CloudTrail Lake if you don\'t delete it.</p> </important> <p>When you deregister a delegated administrator account for Audit Manager, the data for that account isn’t deleted. If you want to delete resource data for a delegated administrator account, you must perform that task separately before you deregister the account. Either, you can do this in the Audit Manager console. Or, you can use one of the delete API operations that are provided by Audit Manager. </p> <p>To delete your Audit Manager resource data, see the following instructions: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessment.html">DeleteAssessment</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-assessment.html">Deleting an assessment</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFramework.html">DeleteAssessmentFramework</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-custom-framework.html">Deleting a custom framework</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentFrameworkShare.html">DeleteAssessmentFrameworkShare</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/deleting-shared-framework-requests.html">Deleting a share request</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteAssessmentReport.html">DeleteAssessmentReport</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#delete-assessment-report-steps">Deleting an assessment report</a> in the <i>Audit Manager User Guide</i>)</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeleteControl.html">DeleteControl</a> (see also: <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/delete-controls.html">Deleting a custom control</a> in the <i>Audit Manager User Guide</i>)</p> </li> </ul> <p>At this time, Audit Manager doesn\'t provide an option to delete evidence for a specific delegated administrator. Instead, when your management account deregisters Audit Manager, we perform a cleanup for the current delegated administrator account at the time of deregistration.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          adminAccountId: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description(' The identifier for the administrator account. '),
          ),
        }),
      ),
    )
    .output(DeregisterOrganizationAdminAccountResponseSchema),
  putAssessmentsAssessmentIdDisassociateFromAssessmentReport: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/disassociateFromAssessmentReport',
      description:
        ' Disassociates an evidence folder from the specified assessment report in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(DisassociateAssessmentReportEvidenceFolderResponseSchema),
  getAccountStatus: oc
    .route({
      method: 'GET',
      path: '/account/status',
      description: ' Returns the registration status of an account in Audit Manager. ',
      successDescription: 'Success',
    })
    .output(GetAccountStatusResponseSchema),
  getAssessmentsAssessmentIdReportsAssessmentReportIdUrl: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/reports/{assessmentReportId}/url',
      description: ' Returns the URL of an assessment report in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(GetAssessmentReportUrlResponseSchema),
  getAssessmentsAssessmentIdChangelogs: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/changelogs',
      description: ' Returns a list of changelogs from Audit Manager. ',
      successDescription: 'Success',
    })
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetChangeLogsResponseSchema),
  getDelegations: oc
    .route({
      method: 'GET',
      path: '/delegations',
      description: ' Returns a list of delegations from an audit owner to a delegate. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetDelegationsResponseSchema),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId:
    oc
      .route({
        method: 'GET',
        path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}',
        description: ' Returns evidence from Audit Manager. ',
        successDescription: 'Success',
      })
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
      .output(GetEvidenceResponseSchema),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence',
      description: ' Returns all evidence from a specified evidence folder in Audit Manager. ',
      successDescription: 'Success',
    })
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetEvidenceByEvidenceFolderResponseSchema),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}',
      description: ' Returns an evidence folder from the specified assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(GetEvidenceFolderResponseSchema),
  getAssessmentsAssessmentIdEvidenceFolders: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/evidenceFolders',
      description: ' Returns the evidence folders from a specified assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentResponseSchema),
  getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId: oc
    .route({
      method: 'GET',
      path: '/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}',
      description:
        ' Returns a list of evidence folders that are associated with a specified control in an Audit Manager assessment. ',
      successDescription: 'Success',
    })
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentControlResponseSchema),
  getInsights: oc
    .route({
      method: 'GET',
      path: '/insights',
      description: 'Gets the latest analytics data for all your current active assessments. ',
      successDescription: 'Success',
    })
    .output(GetInsightsResponseSchema),
  getInsightsAssessmentsAssessmentId: oc
    .route({
      method: 'GET',
      path: '/insights/assessments/{assessmentId}',
      description: 'Gets the latest analytics data for a specific active assessment. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        assessmentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    )
    .output(GetInsightsByAssessmentResponseSchema),
  getAccountOrganizationAdminAccount: oc
    .route({
      method: 'GET',
      path: '/account/organizationAdminAccount',
      description:
        ' Returns the name of the delegated Amazon Web Services administrator account for the organization. ',
      successDescription: 'Success',
    })
    .output(GetOrganizationAdminAccountResponseSchema),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      description:
        'Returns a list of all of the Amazon Web Services that you can choose to include in your assessment. When you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_CreateAssessment.html">create an assessment</a>, specify which of these services you want to include to narrow the assessment\'s <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_Scope.html">scope</a>.',
      successDescription: 'Success',
    })
    .output(GetServicesInScopeResponseSchema),
  getSettingsAttribute: oc
    .route({
      method: 'GET',
      path: '/settings/{attribute}',
      description: ' Returns the settings for the specified Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        attribute: v.picklist([
          'ALL',
          'IS_AWS_ORG_ENABLED',
          'SNS_TOPIC',
          'DEFAULT_ASSESSMENT_REPORTS_DESTINATION',
          'DEFAULT_PROCESS_OWNERS',
          'EVIDENCE_FINDER_ENABLEMENT',
          'DEREGISTRATION_POLICY',
        ]),
      }),
    )
    .output(GetSettingsResponseSchema),
  getInsightsControlsByAssessmentControlDomainIdAssessmentId: oc
    .route({
      method: 'GET',
      path: '/insights/controls-by-assessment#controlDomainId&assessmentId',
      description:
        '<p>Lists the latest analytics data for controls within a specific control domain and a specific active assessment.</p> <note> <p>Control insights are listed only if the control belongs to the control domain and assessment that was specified. Moreover, the control must have collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsByAssessment</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        controlDomainId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListAssessmentControlInsightsByControlDomainResponseSchema),
  getAssessmentFrameworkShareRequestsRequestType: oc
    .route({
      method: 'GET',
      path: '/assessmentFrameworkShareRequests#requestType',
      description:
        ' Returns a list of sent or received share requests for custom frameworks in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        requestType: v.picklist(['SENT', 'RECEIVED']),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListAssessmentFrameworkShareRequestsResponseSchema),
  getAssessmentFrameworksFrameworkType: oc
    .route({
      method: 'GET',
      path: '/assessmentFrameworks#frameworkType',
      description:
        ' Returns a list of the frameworks that are available in the Audit Manager framework library. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        frameworkType: v.picklist(['Standard', 'Custom']),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListAssessmentFrameworksResponseSchema),
  getAssessmentReports: oc
    .route({
      method: 'GET',
      path: '/assessmentReports',
      description: ' Returns a list of assessment reports created in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListAssessmentReportsResponseSchema),
  getInsightsControlDomains: oc
    .route({
      method: 'GET',
      path: '/insights/control-domains',
      description:
        '<p>Lists the latest analytics data for control domains across all of your active assessments. </p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that control domain.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListControlDomainInsightsResponseSchema),
  getInsightsControlDomainsByAssessmentAssessmentId: oc
    .route({
      method: 'GET',
      path: '/insights/control-domains-by-assessment#assessmentId',
      description:
        '<p>Lists analytics data for control domains within a specified active assessment.</p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that domain.</p> </note>',
      successDescription: 'Success',
    })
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListControlDomainInsightsByAssessmentResponseSchema),
  getInsightsControlsControlDomainId: oc
    .route({
      method: 'GET',
      path: '/insights/controls#controlDomainId',
      description:
        '<p>Lists the latest analytics data for controls within a specific control domain across all active assessments.</p> <note> <p>Control insights are listed only if the control belongs to the control domain that was specified and the control collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsMetadata</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        controlDomainId: v.pipe(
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListControlInsightsByControlDomainResponseSchema),
  getControlsControlType: oc
    .route({
      method: 'GET',
      path: '/controls#controlType',
      description: ' Returns a list of controls from Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        controlType: v.picklist(['Standard', 'Custom']),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListControlsResponseSchema),
  getDataSourceKeywordsSource: oc
    .route({
      method: 'GET',
      path: '/dataSourceKeywords#source',
      description:
        ' Returns a list of keywords that are pre-mapped to the specified control data source. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        source: v.picklist([
          'AWS_Cloudtrail',
          'AWS_Config',
          'AWS_Security_Hub',
          'AWS_API_Call',
          'MANUAL',
        ]),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListKeywordsForDataSourceResponseSchema),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      description: ' Returns a list of all Audit Manager notifications. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListNotificationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: ' Returns a list of tags for the specified resource in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:.*:auditmanager:.*/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: ' Tags the specified resource in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:.*:auditmanager:.*/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags that are associated with the resource. '),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postAccountRegisterAccount: oc
    .route({
      method: 'POST',
      path: '/account/registerAccount',
      description: ' Enables Audit Manager for the specified Amazon Web Services account. ',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          kmsKey: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:.*:kms:.*|DEFAULT/),
              v.minCodePoints(7),
              v.maxCodePoints(2048),
            ),
            v.description(' The KMS key details. '),
          ),
          delegatedAdminAccount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description(' The delegated administrator account for Audit Manager. '),
          ),
        }),
      ),
    )
    .output(RegisterAccountResponseSchema),
  postAccountRegisterOrganizationAdminAccount: oc
    .route({
      method: 'POST',
      path: '/account/registerOrganizationAdminAccount',
      description:
        ' Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description(' The identifier for the delegated administrator account. '),
        ),
      }),
    )
    .output(RegisterOrganizationAdminAccountResponseSchema),
  postAssessmentFrameworksFrameworkIdShareRequests: oc
    .route({
      method: 'POST',
      path: '/assessmentFrameworks/{frameworkId}/shareRequests',
      description:
        '<p> Creates a share request for a custom framework in Audit Manager. </p> <p>The share request specifies a recipient and notifies them that a custom framework is available. Recipients have 120 days to accept or decline the request. If no action is taken, the share request expires.</p> <p>When you create a share request, Audit Manager stores a snapshot of your custom framework in the US East (N. Virginia) Amazon Web Services Region. Audit Manager also stores a backup of the same snapshot in the US West (Oregon) Amazon Web Services Region.</p> <p>Audit Manager deletes the snapshot and the backup snapshot when one of the following events occurs:</p> <ul> <li> <p>The sender revokes the share request.</p> </li> <li> <p>The recipient declines the share request.</p> </li> <li> <p>The recipient encounters an error and doesn\'t successfully accept the share request.</p> </li> <li> <p>The share request expires before the recipient responds to the request.</p> </li> </ul> <p>When a sender <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/framework-sharing.html#framework-sharing-resend">resends a share request</a>, the snapshot is replaced with an updated version that corresponds with the latest version of the custom framework. </p> <p>When a recipient accepts a share request, the snapshot is replicated into their Amazon Web Services account under the Amazon Web Services Region that was specified in the share request. </p> <important> <p>When you invoke the <code>StartAssessmentFrameworkShare</code> API, you are about to share a custom framework with another Amazon Web Services account. You may not share a custom framework that is derived from a standard framework if the standard framework is designated as not eligible for sharing by Amazon Web Services, unless you have obtained permission to do so from the owner of the standard framework. To learn more about which standard frameworks are eligible for sharing, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/share-custom-framework-concepts-and-terminology.html#eligibility">Framework sharing eligibility</a> in the <i>Audit Manager User Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        frameworkId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        destinationAccount: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description(' The Amazon Web Services account of the recipient. '),
        ),
        destinationRegion: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)),
          v.description(' The Amazon Web Services Region of the recipient. '),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(500)),
            v.description(' An optional comment from the sender about the share request. '),
          ),
        ),
      }),
    )
    .output(StartAssessmentFrameworkShareResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: ' Removes a tag from a resource in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:.*:auditmanager:.*/),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}',
      description: ' Updates a control within an assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(UpdateAssessmentControlResponseSchema),
  putAssessmentsAssessmentIdControlSetsControlSetIdStatus: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/controlSets/{controlSetId}/status',
      description: ' Updates the status of a control set in an Audit Manager assessment. ',
      successDescription: 'Success',
    })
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
    .output(UpdateAssessmentControlSetStatusResponseSchema),
  putAssessmentFrameworkShareRequestsRequestId: oc
    .route({
      method: 'PUT',
      path: '/assessmentFrameworkShareRequests/{requestId}',
      description: ' Updates a share request for a custom framework in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        requestType: v.pipe(
          v.picklist(['SENT', 'RECEIVED']),
          v.description(
            'Specifies whether the share request is a sent request or a received request.',
          ),
        ),
        action: v.pipe(
          v.picklist(['ACCEPT', 'DECLINE', 'REVOKE']),
          v.description('Specifies the update action for the share request.'),
        ),
      }),
    )
    .output(UpdateAssessmentFrameworkShareResponseSchema),
  putAssessmentsAssessmentIdStatus: oc
    .route({
      method: 'PUT',
      path: '/assessments/{assessmentId}/status',
      description: ' Updates the status of an assessment in Audit Manager. ',
      successDescription: 'Success',
    })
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
    .output(UpdateAssessmentStatusResponseSchema),
  putSettings: oc
    .route({
      method: 'PUT',
      path: '/settings',
      description: ' Updates Audit Manager settings for the current account. ',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          snsTopic: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:.*:sns:.*|NONE/),
              v.minCodePoints(4),
              v.maxCodePoints(2048),
            ),
            v.description(
              ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
            ),
          ),
          defaultAssessmentReportsDestination: v.pipe(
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
          defaultProcessOwners: v.pipe(
            v.array(RoleSchema),
            v.description(' A list of the default audit owners. '),
          ),
          kmsKey: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:.*:kms:.*|DEFAULT/),
              v.minCodePoints(7),
              v.maxCodePoints(2048),
            ),
            v.description(' The KMS key details. '),
          ),
          evidenceFinderEnabled: v.pipe(
            v.boolean(),
            v.description(
              '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
            ),
          ),
          deregistrationPolicy: v.pipe(
            v.partial(
              v.object({
                deleteResources: v.intersect([
                  DeleteResourcesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
            ),
          ),
        }),
      ),
    )
    .output(UpdateSettingsResponseSchema),
  postAssessmentReportsIntegrity: oc
    .route({
      method: 'POST',
      path: '/assessmentReports/integrity',
      description: ' Validates the integrity of an assessment report in Audit Manager. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        s3RelativePath: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(S|s)3:\/\/[a-zA-Z0-9\-\.\(\)\'\*\_\!\/]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
          ),
        ),
      }),
    )
    .output(ValidateAssessmentReportIntegrityResponseSchema),
}

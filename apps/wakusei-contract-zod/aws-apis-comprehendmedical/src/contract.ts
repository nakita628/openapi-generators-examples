import { oc } from '@orpc/contract'
import {
  DescribeEntitiesDetectionV2JobRequestSchema,
  DescribeEntitiesDetectionV2JobResponseSchema,
  DescribeICD10CMInferenceJobRequestSchema,
  DescribeICD10CMInferenceJobResponseSchema,
  DescribePHIDetectionJobRequestSchema,
  DescribePHIDetectionJobResponseSchema,
  DescribeRxNormInferenceJobRequestSchema,
  DescribeRxNormInferenceJobResponseSchema,
  DescribeSNOMEDCTInferenceJobRequestSchema,
  DescribeSNOMEDCTInferenceJobResponseSchema,
  DetectEntitiesRequestSchema,
  DetectEntitiesResponseSchema,
  DetectEntitiesV2RequestSchema,
  DetectEntitiesV2ResponseSchema,
  DetectPHIRequestSchema,
  DetectPHIResponseSchema,
  InferICD10CMRequestSchema,
  InferICD10CMResponseSchema,
  InferRxNormRequestSchema,
  InferRxNormResponseSchema,
  InferSNOMEDCTRequestSchema,
  InferSNOMEDCTResponseSchema,
  ListEntitiesDetectionV2JobsRequestSchema,
  ListEntitiesDetectionV2JobsResponseSchema,
  ListICD10CMInferenceJobsRequestSchema,
  ListICD10CMInferenceJobsResponseSchema,
  ListPHIDetectionJobsRequestSchema,
  ListPHIDetectionJobsResponseSchema,
  ListRxNormInferenceJobsRequestSchema,
  ListRxNormInferenceJobsResponseSchema,
  ListSNOMEDCTInferenceJobsRequestSchema,
  ListSNOMEDCTInferenceJobsResponseSchema,
  StartEntitiesDetectionV2JobRequestSchema,
  StartEntitiesDetectionV2JobResponseSchema,
  StartICD10CMInferenceJobRequestSchema,
  StartICD10CMInferenceJobResponseSchema,
  StartPHIDetectionJobRequestSchema,
  StartPHIDetectionJobResponseSchema,
  StartRxNormInferenceJobRequestSchema,
  StartRxNormInferenceJobResponseSchema,
  StartSNOMEDCTInferenceJobRequestSchema,
  StartSNOMEDCTInferenceJobResponseSchema,
  StopEntitiesDetectionV2JobRequestSchema,
  StopEntitiesDetectionV2JobResponseSchema,
  StopICD10CMInferenceJobRequestSchema,
  StopICD10CMInferenceJobResponseSchema,
  StopPHIDetectionJobRequestSchema,
  StopPHIDetectionJobResponseSchema,
  StopRxNormInferenceJobRequestSchema,
  StopRxNormInferenceJobResponseSchema,
  StopSNOMEDCTInferenceJobRequestSchema,
  StopSNOMEDCTInferenceJobResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
      description:
        'Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribeEntitiesDetectionV2JobRequestSchema)
    .output(DescribeEntitiesDetectionV2JobResponseSchema),
  postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
      description:
        'Gets the properties associated with an InferICD10CM job. Use this operation to get the status of an inference job.',
      successDescription: 'Success',
    })
    .input(DescribeICD10CMInferenceJobRequestSchema)
    .output(DescribeICD10CMInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030DescribePHIDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
      description:
        'Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job.',
      successDescription: 'Success',
    })
    .input(DescribePHIDetectionJobRequestSchema)
    .output(DescribePHIDetectionJobResponseSchema),
  postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
      description:
        'Gets the properties associated with an InferRxNorm job. Use this operation to get the status of an inference job.',
      successDescription: 'Success',
    })
    .input(DescribeRxNormInferenceJobRequestSchema)
    .output(DescribeRxNormInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
      description:
        ' Gets the properties associated with an InferSNOMEDCT job. Use this operation to get the status of an inference job. ',
      successDescription: 'Success',
    })
    .input(DescribeSNOMEDCTInferenceJobRequestSchema)
    .output(DescribeSNOMEDCTInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030DetectEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
      description:
        '<p>The <code>DetectEntities</code> operation is deprecated. You should use the <a>DetectEntitiesV2</a> operation instead.</p> <p> Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information .</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DetectEntitiesRequestSchema)
    .output(DetectEntitiesResponseSchema),
  postXAmzTargetComprehendMedical20181030DetectEntitiesV2: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
      description:
        '<p>Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information. Amazon Comprehend Medical only detects medical entities in English language texts.</p> <p>The <code>DetectEntitiesV2</code> operation replaces the <a>DetectEntities</a> operation. This new action uses a different model for determining the entities in your medical text and changes the way that some entities are returned in the output. You should use the <code>DetectEntitiesV2</code> operation in all new applications.</p> <p>The <code>DetectEntitiesV2</code> operation returns the <code>Acuity</code> and <code>Direction</code> entities as attributes instead of types. </p>',
      successDescription: 'Success',
    })
    .input(DetectEntitiesV2RequestSchema)
    .output(DetectEntitiesV2ResponseSchema),
  postXAmzTargetComprehendMedical20181030DetectPHI: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
      description:
        ' Inspects the clinical text for protected health information (PHI) entities and returns the entity category, location, and confidence score for each entity. Amazon Comprehend Medical only detects entities in English language texts.',
      successDescription: 'Success',
    })
    .input(DetectPHIRequestSchema)
    .output(DetectPHIResponseSchema),
  postXAmzTargetComprehendMedical20181030InferICD10CM: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
      description:
        'InferICD10CM detects medical conditions as entities listed in a patient record and links those entities to normalized concept identifiers in the ICD-10-CM knowledge base from the Centers for Disease Control. Amazon Comprehend Medical only detects medical entities in English language texts. ',
      successDescription: 'Success',
    })
    .input(InferICD10CMRequestSchema)
    .output(InferICD10CMResponseSchema),
  postXAmzTargetComprehendMedical20181030InferRxNorm: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.InferRxNorm',
      description:
        'InferRxNorm detects medications as entities listed in a patient record and links to the normalized concept identifiers in the RxNorm database from the National Library of Medicine. Amazon Comprehend Medical only detects medical entities in English language texts. ',
      successDescription: 'Success',
    })
    .input(InferRxNormRequestSchema)
    .output(InferRxNormResponseSchema),
  postXAmzTargetComprehendMedical20181030InferSNOMEDCT: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.InferSNOMEDCT',
      description:
        ' InferSNOMEDCT detects possible medical concepts as entities and links them to codes from the Systematized Nomenclature of Medicine, Clinical Terms (SNOMED-CT) ontology',
      successDescription: 'Success',
    })
    .input(InferSNOMEDCTRequestSchema)
    .output(InferSNOMEDCTResponseSchema),
  postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
      description: 'Gets a list of medical entity detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(ListEntitiesDetectionV2JobsRequestSchema)
    .output(ListEntitiesDetectionV2JobsResponseSchema),
  postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
      description: 'Gets a list of InferICD10CM jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(ListICD10CMInferenceJobsRequestSchema)
    .output(ListICD10CMInferenceJobsResponseSchema),
  postXAmzTargetComprehendMedical20181030ListPHIDetectionJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.ListPHIDetectionJobs',
      description:
        'Gets a list of protected health information (PHI) detection jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(ListPHIDetectionJobsRequestSchema)
    .output(ListPHIDetectionJobsResponseSchema),
  postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.ListRxNormInferenceJobs',
      description: 'Gets a list of InferRxNorm jobs that you have submitted.',
      successDescription: 'Success',
    })
    .input(ListRxNormInferenceJobsRequestSchema)
    .output(ListRxNormInferenceJobsResponseSchema),
  postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs',
      description: ' Gets a list of InferSNOMEDCT jobs a user has submitted. ',
      successDescription: 'Success',
    })
    .input(ListSNOMEDCTInferenceJobsRequestSchema)
    .output(ListSNOMEDCTInferenceJobsResponseSchema),
  postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2Job: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
      description:
        'Starts an asynchronous medical entity detection job for a collection of documents. Use the <code>DescribeEntitiesDetectionV2Job</code> operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartEntitiesDetectionV2JobRequestSchema)
    .output(StartEntitiesDetectionV2JobResponseSchema),
  postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
      description:
        'Starts an asynchronous job to detect medical conditions and link them to the ICD-10-CM ontology. Use the <code>DescribeICD10CMInferenceJob</code> operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartICD10CMInferenceJobRequestSchema)
    .output(StartICD10CMInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StartPHIDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StartPHIDetectionJob',
      description:
        'Starts an asynchronous job to detect protected health information (PHI). Use the <code>DescribePHIDetectionJob</code> operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartPHIDetectionJobRequestSchema)
    .output(StartPHIDetectionJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StartRxNormInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
      description:
        'Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the <code>DescribeRxNormInferenceJob</code> operation to track the status of a job.',
      successDescription: 'Success',
    })
    .input(StartRxNormInferenceJobRequestSchema)
    .output(StartRxNormInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
      description:
        ' Starts an asynchronous job to detect medical concepts and link them to the SNOMED-CT ontology. Use the DescribeSNOMEDCTInferenceJob operation to track the status of a job. ',
      successDescription: 'Success',
    })
    .input(StartSNOMEDCTInferenceJobRequestSchema)
    .output(StartSNOMEDCTInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
      description: 'Stops a medical entities detection job in progress.',
      successDescription: 'Success',
    })
    .input(StopEntitiesDetectionV2JobRequestSchema)
    .output(StopEntitiesDetectionV2JobResponseSchema),
  postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
      description: 'Stops an InferICD10CM inference job in progress.',
      successDescription: 'Success',
    })
    .input(StopICD10CMInferenceJobRequestSchema)
    .output(StopICD10CMInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StopPHIDetectionJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
      description: 'Stops a protected health information (PHI) detection job in progress.',
      successDescription: 'Success',
    })
    .input(StopPHIDetectionJobRequestSchema)
    .output(StopPHIDetectionJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StopRxNormInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
      description: 'Stops an InferRxNorm inference job in progress.',
      successDescription: 'Success',
    })
    .input(StopRxNormInferenceJobRequestSchema)
    .output(StopRxNormInferenceJobResponseSchema),
  postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
      description: ' Stops an InferSNOMEDCT inference job in progress. ',
      successDescription: 'Success',
    })
    .input(StopSNOMEDCTInferenceJobRequestSchema)
    .output(StopSNOMEDCTInferenceJobResponseSchema),
}

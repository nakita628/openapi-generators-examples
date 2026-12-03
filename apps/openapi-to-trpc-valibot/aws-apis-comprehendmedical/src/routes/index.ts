import { initTRPC } from '@trpc/server'
import { XAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobRouter } from './x-amz-target-comprehend-medical20181030-describe-entities-detection-v2-job'
import { XAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-describe-icd10-cm-inference-job'
import { XAmzTargetComprehendMedical20181030DescribePHIDetectionJobRouter } from './x-amz-target-comprehend-medical20181030-describe-phi-detection-job'
import { XAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-describe-rx-norm-inference-job'
import { XAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-describe-snomedct-inference-job'
import { XAmzTargetComprehendMedical20181030DetectEntitiesRouter } from './x-amz-target-comprehend-medical20181030-detect-entities'
import { XAmzTargetComprehendMedical20181030DetectEntitiesV2Router } from './x-amz-target-comprehend-medical20181030-detect-entities-v2'
import { XAmzTargetComprehendMedical20181030DetectPHIRouter } from './x-amz-target-comprehend-medical20181030-detect-phi'
import { XAmzTargetComprehendMedical20181030InferICD10CMRouter } from './x-amz-target-comprehend-medical20181030-infer-icd10-cm'
import { XAmzTargetComprehendMedical20181030InferRxNormRouter } from './x-amz-target-comprehend-medical20181030-infer-rx-norm'
import { XAmzTargetComprehendMedical20181030InferSNOMEDCTRouter } from './x-amz-target-comprehend-medical20181030-infer-snomedct'
import { XAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsRouter } from './x-amz-target-comprehend-medical20181030-list-entities-detection-v2-jobs'
import { XAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsRouter } from './x-amz-target-comprehend-medical20181030-list-icd10-cm-inference-jobs'
import { XAmzTargetComprehendMedical20181030ListPHIDetectionJobsRouter } from './x-amz-target-comprehend-medical20181030-list-phi-detection-jobs'
import { XAmzTargetComprehendMedical20181030ListRxNormInferenceJobsRouter } from './x-amz-target-comprehend-medical20181030-list-rx-norm-inference-jobs'
import { XAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsRouter } from './x-amz-target-comprehend-medical20181030-list-snomedct-inference-jobs'
import { XAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobRouter } from './x-amz-target-comprehend-medical20181030-start-entities-detection-v2-job'
import { XAmzTargetComprehendMedical20181030StartICD10CMInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-start-icd10-cm-inference-job'
import { XAmzTargetComprehendMedical20181030StartPHIDetectionJobRouter } from './x-amz-target-comprehend-medical20181030-start-phi-detection-job'
import { XAmzTargetComprehendMedical20181030StartRxNormInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-start-rx-norm-inference-job'
import { XAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-start-snomedct-inference-job'
import { XAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobRouter } from './x-amz-target-comprehend-medical20181030-stop-entities-detection-v2-job'
import { XAmzTargetComprehendMedical20181030StopICD10CMInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-stop-icd10-cm-inference-job'
import { XAmzTargetComprehendMedical20181030StopPHIDetectionJobRouter } from './x-amz-target-comprehend-medical20181030-stop-phi-detection-job'
import { XAmzTargetComprehendMedical20181030StopRxNormInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-stop-rx-norm-inference-job'
import { XAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobRouter } from './x-amz-target-comprehend-medical20181030-stop-snomedct-inference-job'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job:
    XAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobRouter,
  XAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob:
    XAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobRouter,
  XAmzTargetComprehendMedical20181030DescribePHIDetectionJob:
    XAmzTargetComprehendMedical20181030DescribePHIDetectionJobRouter,
  XAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob:
    XAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobRouter,
  XAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob:
    XAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobRouter,
  XAmzTargetComprehendMedical20181030DetectEntities:
    XAmzTargetComprehendMedical20181030DetectEntitiesRouter,
  XAmzTargetComprehendMedical20181030DetectEntitiesV2:
    XAmzTargetComprehendMedical20181030DetectEntitiesV2Router,
  XAmzTargetComprehendMedical20181030DetectPHI: XAmzTargetComprehendMedical20181030DetectPHIRouter,
  XAmzTargetComprehendMedical20181030InferICD10CM:
    XAmzTargetComprehendMedical20181030InferICD10CMRouter,
  XAmzTargetComprehendMedical20181030InferRxNorm:
    XAmzTargetComprehendMedical20181030InferRxNormRouter,
  XAmzTargetComprehendMedical20181030InferSNOMEDCT:
    XAmzTargetComprehendMedical20181030InferSNOMEDCTRouter,
  XAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs:
    XAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsRouter,
  XAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs:
    XAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsRouter,
  XAmzTargetComprehendMedical20181030ListPHIDetectionJobs:
    XAmzTargetComprehendMedical20181030ListPHIDetectionJobsRouter,
  XAmzTargetComprehendMedical20181030ListRxNormInferenceJobs:
    XAmzTargetComprehendMedical20181030ListRxNormInferenceJobsRouter,
  XAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs:
    XAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsRouter,
  XAmzTargetComprehendMedical20181030StartEntitiesDetectionV2Job:
    XAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobRouter,
  XAmzTargetComprehendMedical20181030StartICD10CMInferenceJob:
    XAmzTargetComprehendMedical20181030StartICD10CMInferenceJobRouter,
  XAmzTargetComprehendMedical20181030StartPHIDetectionJob:
    XAmzTargetComprehendMedical20181030StartPHIDetectionJobRouter,
  XAmzTargetComprehendMedical20181030StartRxNormInferenceJob:
    XAmzTargetComprehendMedical20181030StartRxNormInferenceJobRouter,
  XAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob:
    XAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobRouter,
  XAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job:
    XAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobRouter,
  XAmzTargetComprehendMedical20181030StopICD10CMInferenceJob:
    XAmzTargetComprehendMedical20181030StopICD10CMInferenceJobRouter,
  XAmzTargetComprehendMedical20181030StopPHIDetectionJob:
    XAmzTargetComprehendMedical20181030StopPHIDetectionJobRouter,
  XAmzTargetComprehendMedical20181030StopRxNormInferenceJob:
    XAmzTargetComprehendMedical20181030StopRxNormInferenceJobRouter,
  XAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob:
    XAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobRouter,
})

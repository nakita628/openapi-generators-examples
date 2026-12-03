import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSMPMeteringServiceBatchMeterUsageRouter } from './x-amz-target-awsmp-metering-service-batch-meter-usage'
import { XAmzTargetAWSMPMeteringServiceMeterUsageRouter } from './x-amz-target-awsmp-metering-service-meter-usage'
import { XAmzTargetAWSMPMeteringServiceRegisterUsageRouter } from './x-amz-target-awsmp-metering-service-register-usage'
import { XAmzTargetAWSMPMeteringServiceResolveCustomerRouter } from './x-amz-target-awsmp-metering-service-resolve-customer'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSMPMeteringServiceBatchMeterUsage:
    XAmzTargetAWSMPMeteringServiceBatchMeterUsageRouter,
  XAmzTargetAWSMPMeteringServiceMeterUsage: XAmzTargetAWSMPMeteringServiceMeterUsageRouter,
  XAmzTargetAWSMPMeteringServiceRegisterUsage: XAmzTargetAWSMPMeteringServiceRegisterUsageRouter,
  XAmzTargetAWSMPMeteringServiceResolveCustomer:
    XAmzTargetAWSMPMeteringServiceResolveCustomerRouter,
})

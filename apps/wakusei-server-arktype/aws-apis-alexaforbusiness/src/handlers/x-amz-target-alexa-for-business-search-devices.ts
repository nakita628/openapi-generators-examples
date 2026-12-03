import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchDevicesResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchDevices',
    description: 'Searches devices and lists the ones that meet a set of filter criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of devices. Supported filter keys are DeviceName, DeviceStatus, DeviceStatusDetailCode, RoomName, DeviceType, DeviceSerialNumber, UnassociatedOnly, ConnectionStatus (ONLINE and OFFLINE), NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the specified set of devices. Supported sort keys are DeviceName, DeviceStatus, RoomName, DeviceType, DeviceSerialNumber, ConnectionStatus, NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
        ),
      ),
    }),
  )
  .output(SearchDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

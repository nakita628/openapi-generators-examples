import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConsumerV1Appointments = os.getConsumerV1Appointments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConsumerV1Appointments = os.postConsumerV1Appointments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1AppointmentsBookingfields =
  os.getConsumerV1AppointmentsBookingfields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1AppointmentsCustomfields =
  os.getConsumerV1AppointmentsCustomfields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1AppointmentsId = os.getConsumerV1AppointmentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConsumerV1AppointmentsId = os.deleteConsumerV1AppointmentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConsumerV1AppointmentsIdBook = os.putConsumerV1AppointmentsIdBook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConsumerV1AppointmentsIdCancel = os.putConsumerV1AppointmentsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConsumerV1AppointmentsIdConfirm = os.putConsumerV1AppointmentsIdConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConsumerV1AppointmentsIdNoshow = os.putConsumerV1AppointmentsIdNoshow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConsumerV1AppointmentsIdReschedule =
  os.putConsumerV1AppointmentsIdReschedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConsumerV1AppointmentsIdReserve = os.putConsumerV1AppointmentsIdReserve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1AvailabilityServiceIdStartDateEndDate =
  os.getConsumerV1AvailabilityServiceIdStartDateEndDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1AvailabilityServiceIdStartDateEndDateDays =
  os.getConsumerV1AvailabilityServiceIdStartDateEndDateDays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable =
  os.getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1Customers = os.getConsumerV1Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConsumerV1Customers = os.postConsumerV1Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1CustomersBookingfields = os.getConsumerV1CustomersBookingfields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1CustomersCountries = os.getConsumerV1CustomersCountries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1CustomersCustomfields = os.getConsumerV1CustomersCustomfields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1CustomersStates = os.getConsumerV1CustomersStates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1CustomersId = os.getConsumerV1CustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConsumerV1CustomersId = os.putConsumerV1CustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConsumerV1CustomersId = os.deleteConsumerV1CustomersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1Locations = os.getConsumerV1Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1LocationsId = os.getConsumerV1LocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1Resourcegroups = os.getConsumerV1Resourcegroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1ResourcegroupsId = os.getConsumerV1ResourcegroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1Resources = os.getConsumerV1Resources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1ResourcesId = os.getConsumerV1ResourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1ResourcesIdServices = os.getConsumerV1ResourcesIdServices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1Servicegroups = os.getConsumerV1Servicegroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1ServicegroupsId = os.getConsumerV1ServicegroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1Services = os.getConsumerV1Services.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1ServicesAllocationsId = os.getConsumerV1ServicesAllocationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1ServicesId = os.getConsumerV1ServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumerV1ServicesIdAllocations = os.getConsumerV1ServicesIdAllocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConsumerV1ServicesIdResources = os.getConsumerV1ServicesIdResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

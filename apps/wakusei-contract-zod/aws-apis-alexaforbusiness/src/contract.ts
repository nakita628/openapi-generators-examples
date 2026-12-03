import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApproveSkillRequestSchema,
  ApproveSkillResponseSchema,
  ArnSchema,
  AssociateContactWithAddressBookRequestSchema,
  AssociateContactWithAddressBookResponseSchema,
  AssociateDeviceWithNetworkProfileRequestSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
  AssociateDeviceWithRoomRequestSchema,
  AssociateDeviceWithRoomResponseSchema,
  AssociateSkillGroupWithRoomRequestSchema,
  AssociateSkillGroupWithRoomResponseSchema,
  AssociateSkillWithSkillGroupRequestSchema,
  AssociateSkillWithSkillGroupResponseSchema,
  AssociateSkillWithUsersRequestSchema,
  AssociateSkillWithUsersResponseSchema,
  CategoryIdSchema,
  CreateAddressBookRequestSchema,
  CreateAddressBookResponseSchema,
  CreateBusinessReportScheduleRequestSchema,
  CreateBusinessReportScheduleResponseSchema,
  CreateConferenceProviderRequestSchema,
  CreateConferenceProviderResponseSchema,
  CreateContactRequestSchema,
  CreateContactResponseSchema,
  CreateGatewayGroupRequestSchema,
  CreateGatewayGroupResponseSchema,
  CreateNetworkProfileRequestSchema,
  CreateNetworkProfileResponseSchema,
  CreateProfileRequestSchema,
  CreateProfileResponseSchema,
  CreateRoomRequestSchema,
  CreateRoomResponseSchema,
  CreateSkillGroupRequestSchema,
  CreateSkillGroupResponseSchema,
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  DeleteAddressBookRequestSchema,
  DeleteAddressBookResponseSchema,
  DeleteBusinessReportScheduleRequestSchema,
  DeleteBusinessReportScheduleResponseSchema,
  DeleteConferenceProviderRequestSchema,
  DeleteConferenceProviderResponseSchema,
  DeleteContactRequestSchema,
  DeleteContactResponseSchema,
  DeleteDeviceRequestSchema,
  DeleteDeviceResponseSchema,
  DeleteDeviceUsageDataRequestSchema,
  DeleteDeviceUsageDataResponseSchema,
  DeleteGatewayGroupRequestSchema,
  DeleteGatewayGroupResponseSchema,
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResponseSchema,
  DeleteProfileRequestSchema,
  DeleteProfileResponseSchema,
  DeleteRoomRequestSchema,
  DeleteRoomResponseSchema,
  DeleteRoomSkillParameterRequestSchema,
  DeleteRoomSkillParameterResponseSchema,
  DeleteSkillAuthorizationRequestSchema,
  DeleteSkillAuthorizationResponseSchema,
  DeleteSkillGroupRequestSchema,
  DeleteSkillGroupResponseSchema,
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  DeviceEventTypeSchema,
  DisassociateContactFromAddressBookRequestSchema,
  DisassociateContactFromAddressBookResponseSchema,
  DisassociateDeviceFromRoomRequestSchema,
  DisassociateDeviceFromRoomResponseSchema,
  DisassociateSkillFromSkillGroupRequestSchema,
  DisassociateSkillFromSkillGroupResponseSchema,
  DisassociateSkillFromUsersRequestSchema,
  DisassociateSkillFromUsersResponseSchema,
  DisassociateSkillGroupFromRoomRequestSchema,
  DisassociateSkillGroupFromRoomResponseSchema,
  EnablementTypeFilterSchema,
  FilterListSchema,
  ForgetSmartHomeAppliancesRequestSchema,
  ForgetSmartHomeAppliancesResponseSchema,
  GetAddressBookRequestSchema,
  GetAddressBookResponseSchema,
  GetConferencePreferenceRequestSchema,
  GetConferencePreferenceResponseSchema,
  GetConferenceProviderRequestSchema,
  GetConferenceProviderResponseSchema,
  GetContactRequestSchema,
  GetContactResponseSchema,
  GetDeviceRequestSchema,
  GetDeviceResponseSchema,
  GetGatewayGroupRequestSchema,
  GetGatewayGroupResponseSchema,
  GetGatewayRequestSchema,
  GetGatewayResponseSchema,
  GetInvitationConfigurationRequestSchema,
  GetInvitationConfigurationResponseSchema,
  GetNetworkProfileRequestSchema,
  GetNetworkProfileResponseSchema,
  GetProfileRequestSchema,
  GetProfileResponseSchema,
  GetRoomRequestSchema,
  GetRoomResponseSchema,
  GetRoomSkillParameterRequestSchema,
  GetRoomSkillParameterResponseSchema,
  GetSkillGroupRequestSchema,
  GetSkillGroupResponseSchema,
  ListBusinessReportSchedulesResponseSchema,
  ListConferenceProvidersResponseSchema,
  ListDeviceEventsResponseSchema,
  ListGatewayGroupsResponseSchema,
  ListGatewaysResponseSchema,
  ListSkillsResponseSchema,
  ListSkillsStoreCategoriesResponseSchema,
  ListSkillsStoreSkillsByCategoryResponseSchema,
  ListSmartHomeAppliancesResponseSchema,
  ListTagsResponseSchema,
  PutConferencePreferenceRequestSchema,
  PutConferencePreferenceResponseSchema,
  PutInvitationConfigurationRequestSchema,
  PutInvitationConfigurationResponseSchema,
  PutRoomSkillParameterRequestSchema,
  PutRoomSkillParameterResponseSchema,
  PutSkillAuthorizationRequestSchema,
  PutSkillAuthorizationResponseSchema,
  RegisterAVSDeviceRequestSchema,
  RegisterAVSDeviceResponseSchema,
  RejectSkillRequestSchema,
  RejectSkillResponseSchema,
  ResolveRoomRequestSchema,
  ResolveRoomResponseSchema,
  RevokeInvitationRequestSchema,
  RevokeInvitationResponseSchema,
  SearchAddressBooksResponseSchema,
  SearchContactsResponseSchema,
  SearchDevicesResponseSchema,
  SearchNetworkProfilesResponseSchema,
  SearchProfilesResponseSchema,
  SearchRoomsResponseSchema,
  SearchSkillGroupsResponseSchema,
  SearchUsersResponseSchema,
  SendAnnouncementRequestSchema,
  SendAnnouncementResponseSchema,
  SendInvitationRequestSchema,
  SendInvitationResponseSchema,
  SkillTypeFilterSchema,
  SortListSchema,
  StartDeviceSyncRequestSchema,
  StartDeviceSyncResponseSchema,
  StartSmartHomeApplianceDiscoveryRequestSchema,
  StartSmartHomeApplianceDiscoveryResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateAddressBookRequestSchema,
  UpdateAddressBookResponseSchema,
  UpdateBusinessReportScheduleRequestSchema,
  UpdateBusinessReportScheduleResponseSchema,
  UpdateConferenceProviderRequestSchema,
  UpdateConferenceProviderResponseSchema,
  UpdateContactRequestSchema,
  UpdateContactResponseSchema,
  UpdateDeviceRequestSchema,
  UpdateDeviceResponseSchema,
  UpdateGatewayGroupRequestSchema,
  UpdateGatewayGroupResponseSchema,
  UpdateGatewayRequestSchema,
  UpdateGatewayResponseSchema,
  UpdateNetworkProfileRequestSchema,
  UpdateNetworkProfileResponseSchema,
  UpdateProfileRequestSchema,
  UpdateProfileResponseSchema,
  UpdateRoomRequestSchema,
  UpdateRoomResponseSchema,
  UpdateSkillGroupRequestSchema,
  UpdateSkillGroupResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAlexaForBusinessApproveSkill: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ApproveSkill',
      description:
        "Associates a skill with the organization under the customer's AWS account. If a skill is private, the user implicitly accepts access to this skill during enablement.",
      successDescription: 'Success',
    })
    .input(ApproveSkillRequestSchema)
    .output(ApproveSkillResponseSchema),
  postXAmzTargetAlexaForBusinessAssociateContactWithAddressBook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
      description: 'Associates a contact with a given address book.',
      successDescription: 'Success',
    })
    .input(AssociateContactWithAddressBookRequestSchema)
    .output(AssociateContactWithAddressBookResponseSchema),
  postXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
      description: 'Associates a device with the specified network profile.',
      successDescription: 'Success',
    })
    .input(AssociateDeviceWithNetworkProfileRequestSchema)
    .output(AssociateDeviceWithNetworkProfileResponseSchema),
  postXAmzTargetAlexaForBusinessAssociateDeviceWithRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
      description:
        'Associates a device with a given room. This applies all the settings from the room profile to the device, and all the skills in any skill groups added to that room. This operation requires the device to be online, or else a manual sync is required. ',
      successDescription: 'Success',
    })
    .input(AssociateDeviceWithRoomRequestSchema)
    .output(AssociateDeviceWithRoomResponseSchema),
  postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
      description:
        'Associates a skill group with a given room. This enables all skills in the associated skill group on all devices in the room.',
      successDescription: 'Success',
    })
    .input(AssociateSkillGroupWithRoomRequestSchema)
    .output(AssociateSkillGroupWithRoomResponseSchema),
  postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
      description: 'Associates a skill with a skill group.',
      successDescription: 'Success',
    })
    .input(AssociateSkillWithSkillGroupRequestSchema)
    .output(AssociateSkillWithSkillGroupResponseSchema),
  postXAmzTargetAlexaForBusinessAssociateSkillWithUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
      description: 'Makes a private skill available for enrolled users to enable on their devices.',
      successDescription: 'Success',
    })
    .input(AssociateSkillWithUsersRequestSchema)
    .output(AssociateSkillWithUsersResponseSchema),
  postXAmzTargetAlexaForBusinessCreateAddressBook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
      description: 'Creates an address book with the specified details.',
      successDescription: 'Success',
    })
    .input(CreateAddressBookRequestSchema)
    .output(CreateAddressBookResponseSchema),
  postXAmzTargetAlexaForBusinessCreateBusinessReportSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
      description:
        'Creates a recurring schedule for usage reports to deliver to the specified S3 location with a specified daily or weekly interval.',
      successDescription: 'Success',
    })
    .input(CreateBusinessReportScheduleRequestSchema)
    .output(CreateBusinessReportScheduleResponseSchema),
  postXAmzTargetAlexaForBusinessCreateConferenceProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
      description: "Adds a new conference provider under the user's AWS account.",
      successDescription: 'Success',
    })
    .input(CreateConferenceProviderRequestSchema)
    .output(CreateConferenceProviderResponseSchema),
  postXAmzTargetAlexaForBusinessCreateContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateContact',
      description: 'Creates a contact with the specified details.',
      successDescription: 'Success',
    })
    .input(CreateContactRequestSchema)
    .output(CreateContactResponseSchema),
  postXAmzTargetAlexaForBusinessCreateGatewayGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
      description: 'Creates a gateway group with the specified details.',
      successDescription: 'Success',
    })
    .input(CreateGatewayGroupRequestSchema)
    .output(CreateGatewayGroupResponseSchema),
  postXAmzTargetAlexaForBusinessCreateNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
      description: 'Creates a network profile with the specified details.',
      successDescription: 'Success',
    })
    .input(CreateNetworkProfileRequestSchema)
    .output(CreateNetworkProfileResponseSchema),
  postXAmzTargetAlexaForBusinessCreateProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateProfile',
      description: 'Creates a new room profile with the specified details.',
      successDescription: 'Success',
    })
    .input(CreateProfileRequestSchema)
    .output(CreateProfileResponseSchema),
  postXAmzTargetAlexaForBusinessCreateRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
      description: 'Creates a room with the specified details.',
      successDescription: 'Success',
    })
    .input(CreateRoomRequestSchema)
    .output(CreateRoomResponseSchema),
  postXAmzTargetAlexaForBusinessCreateSkillGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
      description: 'Creates a skill group with a specified name and description.',
      successDescription: 'Success',
    })
    .input(CreateSkillGroupRequestSchema)
    .output(CreateSkillGroupResponseSchema),
  postXAmzTargetAlexaForBusinessCreateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.CreateUser',
      description: 'Creates a user.',
      successDescription: 'Success',
    })
    .input(CreateUserRequestSchema)
    .output(CreateUserResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteAddressBook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
      description: 'Deletes an address book by the address book ARN.',
      successDescription: 'Success',
    })
    .input(DeleteAddressBookRequestSchema)
    .output(DeleteAddressBookResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteBusinessReportSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
      description:
        'Deletes the recurring report delivery schedule with the specified schedule ARN.',
      successDescription: 'Success',
    })
    .input(DeleteBusinessReportScheduleRequestSchema)
    .output(DeleteBusinessReportScheduleResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteConferenceProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
      description: 'Deletes a conference provider.',
      successDescription: 'Success',
    })
    .input(DeleteConferenceProviderRequestSchema)
    .output(DeleteConferenceProviderResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
      description: 'Deletes a contact by the contact ARN.',
      successDescription: 'Success',
    })
    .input(DeleteContactRequestSchema)
    .output(DeleteContactResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteDevice',
      description: 'Removes a device from Alexa For Business.',
      successDescription: 'Success',
    })
    .input(DeleteDeviceRequestSchema)
    .output(DeleteDeviceResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteDeviceUsageData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
      description:
        "When this action is called for a specified shared device, it allows authorized users to delete the device's entire previous history of voice input data and associated response data. This action can be called once every 24 hours for a specific shared device.",
      successDescription: 'Success',
    })
    .input(DeleteDeviceUsageDataRequestSchema)
    .output(DeleteDeviceUsageDataResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteGatewayGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
      description: 'Deletes a gateway group.',
      successDescription: 'Success',
    })
    .input(DeleteGatewayGroupRequestSchema)
    .output(DeleteGatewayGroupResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
      description: 'Deletes a network profile by the network profile ARN.',
      successDescription: 'Success',
    })
    .input(DeleteNetworkProfileRequestSchema)
    .output(DeleteNetworkProfileResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteProfile',
      description: 'Deletes a room profile by the profile ARN.',
      successDescription: 'Success',
    })
    .input(DeleteProfileRequestSchema)
    .output(DeleteProfileResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteRoom',
      description: 'Deletes a room by the room ARN.',
      successDescription: 'Success',
    })
    .input(DeleteRoomRequestSchema)
    .output(DeleteRoomResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteRoomSkillParameter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
      description: 'Deletes room skill parameter details by room, skill, and parameter key ID.',
      successDescription: 'Success',
    })
    .input(DeleteRoomSkillParameterRequestSchema)
    .output(DeleteRoomSkillParameterResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteSkillAuthorization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
      description: 'Unlinks a third-party account from a skill.',
      successDescription: 'Success',
    })
    .input(DeleteSkillAuthorizationRequestSchema)
    .output(DeleteSkillAuthorizationResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteSkillGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
      description: 'Deletes a skill group by skill group ARN.',
      successDescription: 'Success',
    })
    .input(DeleteSkillGroupRequestSchema)
    .output(DeleteSkillGroupResponseSchema),
  postXAmzTargetAlexaForBusinessDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DeleteUser',
      description: 'Deletes a specified user by user ARN and enrollment ARN.',
      successDescription: 'Success',
    })
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema),
  postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
      description: 'Disassociates a contact from a given address book.',
      successDescription: 'Success',
    })
    .input(DisassociateContactFromAddressBookRequestSchema)
    .output(DisassociateContactFromAddressBookResponseSchema),
  postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
      description:
        'Disassociates a device from its current room. The device continues to be connected to the Wi-Fi network and is still registered to the account. The device settings and skills are removed from the room.',
      successDescription: 'Success',
    })
    .input(DisassociateDeviceFromRoomRequestSchema)
    .output(DisassociateDeviceFromRoomResponseSchema),
  postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
      description: 'Disassociates a skill from a skill group.',
      successDescription: 'Success',
    })
    .input(DisassociateSkillFromSkillGroupRequestSchema)
    .output(DisassociateSkillFromSkillGroupResponseSchema),
  postXAmzTargetAlexaForBusinessDisassociateSkillFromUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
      description:
        'Makes a private skill unavailable for enrolled users and prevents them from enabling it on their devices.',
      successDescription: 'Success',
    })
    .input(DisassociateSkillFromUsersRequestSchema)
    .output(DisassociateSkillFromUsersResponseSchema),
  postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
      description:
        'Disassociates a skill group from a specified room. This disables all skills in the skill group on all devices in the room.',
      successDescription: 'Success',
    })
    .input(DisassociateSkillGroupFromRoomRequestSchema)
    .output(DisassociateSkillGroupFromRoomResponseSchema),
  postXAmzTargetAlexaForBusinessForgetSmartHomeAppliances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
      description: 'Forgets smart home appliances associated to a room.',
      successDescription: 'Success',
    })
    .input(ForgetSmartHomeAppliancesRequestSchema)
    .output(ForgetSmartHomeAppliancesResponseSchema),
  postXAmzTargetAlexaForBusinessGetAddressBook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetAddressBook',
      description: 'Gets address the book details by the address book ARN.',
      successDescription: 'Success',
    })
    .input(GetAddressBookRequestSchema)
    .output(GetAddressBookResponseSchema),
  postXAmzTargetAlexaForBusinessGetConferencePreference: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
      description: 'Retrieves the existing conference preferences.',
      successDescription: 'Success',
    })
    .input(GetConferencePreferenceRequestSchema)
    .output(GetConferencePreferenceResponseSchema),
  postXAmzTargetAlexaForBusinessGetConferenceProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
      description: 'Gets details about a specific conference provider.',
      successDescription: 'Success',
    })
    .input(GetConferenceProviderRequestSchema)
    .output(GetConferenceProviderResponseSchema),
  postXAmzTargetAlexaForBusinessGetContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetContact',
      description: 'Gets the contact details by the contact ARN.',
      successDescription: 'Success',
    })
    .input(GetContactRequestSchema)
    .output(GetContactResponseSchema),
  postXAmzTargetAlexaForBusinessGetDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetDevice',
      description: 'Gets the details of a device by device ARN.',
      successDescription: 'Success',
    })
    .input(GetDeviceRequestSchema)
    .output(GetDeviceResponseSchema),
  postXAmzTargetAlexaForBusinessGetGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetGateway',
      description: 'Retrieves the details of a gateway.',
      successDescription: 'Success',
    })
    .input(GetGatewayRequestSchema)
    .output(GetGatewayResponseSchema),
  postXAmzTargetAlexaForBusinessGetGatewayGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
      description: 'Retrieves the details of a gateway group.',
      successDescription: 'Success',
    })
    .input(GetGatewayGroupRequestSchema)
    .output(GetGatewayGroupResponseSchema),
  postXAmzTargetAlexaForBusinessGetInvitationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
      description:
        'Retrieves the configured values for the user enrollment invitation email template.',
      successDescription: 'Success',
    })
    .input(GetInvitationConfigurationRequestSchema)
    .output(GetInvitationConfigurationResponseSchema),
  postXAmzTargetAlexaForBusinessGetNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
      description: 'Gets the network profile details by the network profile ARN.',
      successDescription: 'Success',
    })
    .input(GetNetworkProfileRequestSchema)
    .output(GetNetworkProfileResponseSchema),
  postXAmzTargetAlexaForBusinessGetProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetProfile',
      description: 'Gets the details of a room profile by profile ARN.',
      successDescription: 'Success',
    })
    .input(GetProfileRequestSchema)
    .output(GetProfileResponseSchema),
  postXAmzTargetAlexaForBusinessGetRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetRoom',
      description: 'Gets room details by room ARN.',
      successDescription: 'Success',
    })
    .input(GetRoomRequestSchema)
    .output(GetRoomResponseSchema),
  postXAmzTargetAlexaForBusinessGetRoomSkillParameter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
      description: 'Gets room skill parameter details by room, skill, and parameter key ARN.',
      successDescription: 'Success',
    })
    .input(GetRoomSkillParameterRequestSchema)
    .output(GetRoomSkillParameterResponseSchema),
  postXAmzTargetAlexaForBusinessGetSkillGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
      description: 'Gets skill group details by skill group ARN.',
      successDescription: 'Success',
    })
    .input(GetSkillGroupRequestSchema)
    .output(GetSkillGroupResponseSchema),
  postXAmzTargetAlexaForBusinessListBusinessReportSchedules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
      description:
        'Lists the details of the schedules that a user configured. A download URL of the report associated with each schedule is returned every time this action is called. A new download URL is returned each time, and is valid for 24 hours.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListBusinessReportSchedulesResponseSchema),
  postXAmzTargetAlexaForBusinessListConferenceProviders: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
      description: 'Lists conference providers under a specific AWS account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListConferenceProvidersResponseSchema),
  postXAmzTargetAlexaForBusinessListDeviceEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
      description:
        'Lists the device event history, including device connection status, for up to 30 days.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DeviceArn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of a device.' })),
        EventType: z
          .intersection(
            DeviceEventTypeSchema,
            z
              .any()
              .meta({
                description:
                  "The event type to filter device events. If EventType isn't specified, this returns a list of all device events in reverse chronological order. If EventType is specified, this returns a list of device events for that EventType in reverse chronological order. ",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDeviceEventsResponseSchema),
  postXAmzTargetAlexaForBusinessListGatewayGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
      description:
        'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGatewayGroupsResponseSchema),
  postXAmzTargetAlexaForBusinessListGateways: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListGateways',
      description:
        'Retrieves a list of gateway summaries. Use GetGateway to retrieve details of a specific gateway. An optional gateway group ARN can be provided to only retrieve gateway summaries of gateways that are associated with that gateway group ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        GatewayGroupArn: z
          .intersection(
            ArnSchema,
            z.any().meta({ description: 'The gateway group ARN for which to list gateways.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListGatewaysResponseSchema),
  postXAmzTargetAlexaForBusinessListSkills: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListSkills',
      description: 'Lists all enabled skills in a specific skill group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SkillGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the skill group for which to list enabled skills.',
              }),
          )
          .exactOptional(),
        EnablementType: z
          .intersection(
            EnablementTypeFilterSchema,
            z.any().meta({ description: "Whether the skill is enabled under the user's account." }),
          )
          .exactOptional(),
        SkillType: z
          .intersection(
            SkillTypeFilterSchema,
            z
              .any()
              .meta({
                description: 'Whether the skill is publicly available or is a private skill.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSkillsResponseSchema),
  postXAmzTargetAlexaForBusinessListSkillsStoreCategories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
      description: 'Lists all categories in the Alexa skill store.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListSkillsStoreCategoriesResponseSchema),
  postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
      description: 'Lists all skills in the Alexa skill store by category.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CategoryId: z.intersection(
          CategoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The category ID for which the skills are being retrieved from the skill store.',
            }),
        ),
      }),
    )
    .output(ListSkillsStoreSkillsByCategoryResponseSchema),
  postXAmzTargetAlexaForBusinessListSmartHomeAppliances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
      description: 'Lists all of the smart home appliances associated with a room.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RoomArn: z.intersection(
          ArnSchema,
          z.any().meta({ description: 'The room that the appliances are associated with.' }),
        ),
      }),
    )
    .output(ListSmartHomeAppliancesResponseSchema),
  postXAmzTargetAlexaForBusinessListTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ListTags',
      description: 'Lists all tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Arn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({ description: 'The ARN of the specified resource for which to list tags.' }),
        ),
      }),
    )
    .output(ListTagsResponseSchema),
  postXAmzTargetAlexaForBusinessPutConferencePreference: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
      description:
        'Sets the conference preferences on a specific conference provider at the account level.',
      successDescription: 'Success',
    })
    .input(PutConferencePreferenceRequestSchema)
    .output(PutConferencePreferenceResponseSchema),
  postXAmzTargetAlexaForBusinessPutInvitationConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
      description:
        'Configures the email template for the user enrollment invitation with the specified attributes.',
      successDescription: 'Success',
    })
    .input(PutInvitationConfigurationRequestSchema)
    .output(PutInvitationConfigurationResponseSchema),
  postXAmzTargetAlexaForBusinessPutRoomSkillParameter: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
      description:
        'Updates room skill parameter details by room, skill, and parameter key ID. Not all skills have a room skill parameter.',
      successDescription: 'Success',
    })
    .input(PutRoomSkillParameterRequestSchema)
    .output(PutRoomSkillParameterResponseSchema),
  postXAmzTargetAlexaForBusinessPutSkillAuthorization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
      description:
        "Links a user's account to a third-party skill provider. If this API operation is called by an assumed IAM role, the skill being linked must be a private skill. Also, the skill must be owned by the AWS account that assumed the IAM role.",
      successDescription: 'Success',
    })
    .input(PutSkillAuthorizationRequestSchema)
    .output(PutSkillAuthorizationResponseSchema),
  postXAmzTargetAlexaForBusinessRegisterAVSDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
      description:
        'Registers an Alexa-enabled device built by an Original Equipment Manufacturer (OEM) using Alexa Voice Service (AVS).',
      successDescription: 'Success',
    })
    .input(RegisterAVSDeviceRequestSchema)
    .output(RegisterAVSDeviceResponseSchema),
  postXAmzTargetAlexaForBusinessRejectSkill: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
      description:
        "Disassociates a skill from the organization under a user's AWS account. If the skill is a private skill, it moves to an AcceptStatus of PENDING. Any private or public skill that is rejected can be added later by calling the ApproveSkill API. ",
      successDescription: 'Success',
    })
    .input(RejectSkillRequestSchema)
    .output(RejectSkillResponseSchema),
  postXAmzTargetAlexaForBusinessResolveRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.ResolveRoom',
      description:
        '<p>Determines the details for the room from which a skill request was invoked. This operation is used by skill developers.</p> <p>To query ResolveRoom from an Alexa skill, the skill ID needs to be authorized. When the skill is using an AWS Lambda function, the skill is automatically authorized when you publish your skill as a private skill to your AWS account. Skills that are hosted using a custom web service must be manually authorized. To get your skill authorized, contact AWS Support with your AWS account ID that queries the ResolveRoom API and skill ID. </p>',
      successDescription: 'Success',
    })
    .input(ResolveRoomRequestSchema)
    .output(ResolveRoomResponseSchema),
  postXAmzTargetAlexaForBusinessRevokeInvitation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
      description: 'Revokes an invitation and invalidates the enrollment URL.',
      successDescription: 'Success',
    })
    .input(RevokeInvitationRequestSchema)
    .output(RevokeInvitationResponseSchema),
  postXAmzTargetAlexaForBusinessSearchAddressBooks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
      description:
        'Searches address books and lists the ones that meet a set of filter and sort criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchAddressBooksResponseSchema),
  postXAmzTargetAlexaForBusinessSearchContacts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchContacts',
      description:
        'Searches contacts and lists the ones that meet a set of filter and sort criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchContactsResponseSchema),
  postXAmzTargetAlexaForBusinessSearchDevices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchDevices',
      description: 'Searches devices and lists the ones that meet a set of filter criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of devices. Supported filter keys are DeviceName, DeviceStatus, DeviceStatusDetailCode, RoomName, DeviceType, DeviceSerialNumber, UnassociatedOnly, ConnectionStatus (ONLINE and OFFLINE), NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of devices. Supported sort keys are DeviceName, DeviceStatus, RoomName, DeviceType, DeviceSerialNumber, ConnectionStatus, NetworkProfileName, NetworkProfileArn, Feature, and FailureCode.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchDevicesResponseSchema),
  postXAmzTargetAlexaForBusinessSearchNetworkProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
      description:
        'Searches network profiles and lists the ones that meet a set of filter and sort criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchNetworkProfilesResponseSchema),
  postXAmzTargetAlexaForBusinessSearchProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
      description: 'Searches room profiles and lists the ones that meet a set of filter criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProfilesResponseSchema),
  postXAmzTargetAlexaForBusinessSearchRooms: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
      description: 'Searches rooms and lists the ones that meet a set of filter and sort criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchRoomsResponseSchema),
  postXAmzTargetAlexaForBusinessSearchSkillGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
      description:
        'Searches skill groups and lists the ones that meet a set of filter and sort criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchSkillGroupsResponseSchema),
  postXAmzTargetAlexaForBusinessSearchUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
      description: 'Searches users and lists the ones that meet a set of filter and sort criteria.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchUsersResponseSchema),
  postXAmzTargetAlexaForBusinessSendAnnouncement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
      description:
        'Triggers an asynchronous flow to send text, SSML, or audio announcements to rooms that are identified by a search or filter. ',
      successDescription: 'Success',
    })
    .input(SendAnnouncementRequestSchema)
    .output(SendAnnouncementResponseSchema),
  postXAmzTargetAlexaForBusinessSendInvitation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.SendInvitation',
      description:
        'Sends an enrollment invitation email with a URL to a user. The URL is valid for 30 days or until you call this operation again, whichever comes first. ',
      successDescription: 'Success',
    })
    .input(SendInvitationRequestSchema)
    .output(SendInvitationResponseSchema),
  postXAmzTargetAlexaForBusinessStartDeviceSync: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
      description:
        "<p>Resets a device and its account to the known default settings. This clears all information and settings set by previous users in the following ways:</p> <ul> <li> <p>Bluetooth - This unpairs all bluetooth devices paired with your echo device.</p> </li> <li> <p>Volume - This resets the echo device's volume to the default value.</p> </li> <li> <p>Notifications - This clears all notifications from your echo device.</p> </li> <li> <p>Lists - This clears all to-do items from your echo device.</p> </li> <li> <p>Settings - This internally syncs the room's profile (if the device is assigned to a room), contacts, address books, delegation access for account linking, and communications (if enabled on the room profile).</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(StartDeviceSyncRequestSchema)
    .output(StartDeviceSyncResponseSchema),
  postXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
      description: 'Initiates the discovery of any smart home appliances associated with the room.',
      successDescription: 'Success',
    })
    .input(StartSmartHomeApplianceDiscoveryRequestSchema)
    .output(StartSmartHomeApplianceDiscoveryResponseSchema),
  postXAmzTargetAlexaForBusinessTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.TagResource',
      description: 'Adds metadata tags to a specified resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAlexaForBusinessUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UntagResource',
      description: 'Removes metadata tags from a specified resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateAddressBook: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
      description: 'Updates address book details by the address book ARN.',
      successDescription: 'Success',
    })
    .input(UpdateAddressBookRequestSchema)
    .output(UpdateAddressBookResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateBusinessReportSchedule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
      description:
        'Updates the configuration of the report delivery schedule with the specified schedule ARN.',
      successDescription: 'Success',
    })
    .input(UpdateBusinessReportScheduleRequestSchema)
    .output(UpdateBusinessReportScheduleResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateConferenceProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
      description: "Updates an existing conference provider's settings.",
      successDescription: 'Success',
    })
    .input(UpdateConferenceProviderRequestSchema)
    .output(UpdateConferenceProviderResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateContact: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateContact',
      description: 'Updates the contact details by the contact ARN.',
      successDescription: 'Success',
    })
    .input(UpdateContactRequestSchema)
    .output(UpdateContactResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateDevice: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
      description: 'Updates the device name by device ARN.',
      successDescription: 'Success',
    })
    .input(UpdateDeviceRequestSchema)
    .output(UpdateDeviceResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateGateway: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
      description:
        'Updates the details of a gateway. If any optional field is not provided, the existing corresponding value is left unmodified.',
      successDescription: 'Success',
    })
    .input(UpdateGatewayRequestSchema)
    .output(UpdateGatewayResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateGatewayGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
      description:
        'Updates the details of a gateway group. If any optional field is not provided, the existing corresponding value is left unmodified.',
      successDescription: 'Success',
    })
    .input(UpdateGatewayGroupRequestSchema)
    .output(UpdateGatewayGroupResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateNetworkProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
      description: 'Updates a network profile by the network profile ARN.',
      successDescription: 'Success',
    })
    .input(UpdateNetworkProfileRequestSchema)
    .output(UpdateNetworkProfileResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateProfile',
      description: 'Updates an existing room profile by room profile ARN.',
      successDescription: 'Success',
    })
    .input(UpdateProfileRequestSchema)
    .output(UpdateProfileResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateRoom: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateRoom',
      description: 'Updates room details by room ARN.',
      successDescription: 'Success',
    })
    .input(UpdateRoomRequestSchema)
    .output(UpdateRoomResponseSchema),
  postXAmzTargetAlexaForBusinessUpdateSkillGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
      description: 'Updates skill group details by skill group ARN.',
      successDescription: 'Success',
    })
    .input(UpdateSkillGroupRequestSchema)
    .output(UpdateSkillGroupResponseSchema),
}

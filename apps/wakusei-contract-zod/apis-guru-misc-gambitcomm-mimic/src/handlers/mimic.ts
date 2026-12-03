import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMimicAccessAddUserAgentsMask = os.postMimicAccessAddUserAgentsMask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMimicAccessDelUser = os.deleteMimicAccessDelUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAccessGetAcldb = os.getMimicAccessGetAcldb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAccessGetAdmindir = os.getMimicAccessGetAdmindir.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAccessGetAdminuser = os.getMimicAccessGetAdminuser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAccessGetEnabled = os.getMimicAccessGetEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAccessList = os.getMimicAccessList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAccessLoadFilename = os.putMimicAccessLoadFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAccessSaveFilename = os.putMimicAccessSaveFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAccessSetAcldbDatabaseName = os.putMimicAccessSetAcldbDatabaseName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAccessSetEnabledEnabledOrNot = os.putMimicAccessSetEnabledEnabledOrNot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMimicAgentAgentNumAddIP = os.postMimicAgentAgentNumAddIP.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMimicAgentAgentNumFromAddIPPort = os.postMimicAgentAgentNumFromAddIPPort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMimicAgentAgentNumFromDeleteIPPort =
  os.deleteMimicAgentAgentNumFromDeleteIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumFromList = os.getMimicAgentAgentNumFromList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetChanged = os.getMimicAgentAgentNumGetChanged.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetConfigChanged =
  os.getMimicAgentAgentNumGetConfigChanged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumGetDelay = os.getMimicAgentAgentNumGetDelay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetDrops = os.getMimicAgentAgentNumGetDrops.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetHost = os.getMimicAgentAgentNumGetHost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetInformTimeout =
  os.getMimicAgentAgentNumGetInformTimeout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumGetInterface = os.getMimicAgentAgentNumGetInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetMask = os.getMimicAgentAgentNumGetMask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetMibs = os.getMimicAgentAgentNumGetMibs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetNumStarts = os.getMimicAgentAgentNumGetNumStarts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetOiddir = os.getMimicAgentAgentNumGetOiddir.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetOwner = os.getMimicAgentAgentNumGetOwner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetPdusize = os.getMimicAgentAgentNumGetPdusize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetPort = os.getMimicAgentAgentNumGetPort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetPrivdir = os.getMimicAgentAgentNumGetPrivdir.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetProtocol = os.getMimicAgentAgentNumGetProtocol.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetRead = os.getMimicAgentAgentNumGetRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetScen = os.getMimicAgentAgentNumGetScen.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetSim = os.getMimicAgentAgentNumGetSim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetStart = os.getMimicAgentAgentNumGetStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetState = os.getMimicAgentAgentNumGetState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetStateChanged = os.getMimicAgentAgentNumGetStateChanged.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetStatistics = os.getMimicAgentAgentNumGetStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetTrace = os.getMimicAgentAgentNumGetTrace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetValidate = os.getMimicAgentAgentNumGetValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumGetWrite = os.getMimicAgentAgentNumGetWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumHalt = os.putMimicAgentAgentNumHalt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMimicAgentAgentNumIpaliasAddIPPortMaskInterface =
  os.postMimicAgentAgentNumIpaliasAddIPPortMaskInterface.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumIpaliasDeleteIPPort =
  os.deleteMimicAgentAgentNumIpaliasDeleteIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumIpaliasList = os.getMimicAgentAgentNumIpaliasList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumIpaliasStartIPPort =
  os.putMimicAgentAgentNumIpaliasStartIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumIpaliasStatusIPPort =
  os.getMimicAgentAgentNumIpaliasStatusIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumIpaliasStopIPPort =
  os.putMimicAgentAgentNumIpaliasStopIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumPause = os.putMimicAgentAgentNumPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumProtocolMsgCoapGetArgs =
  os.getMimicAgentAgentNumProtocolMsgCoapGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgCoapGetConfig =
  os.getMimicAgentAgentNumProtocolMsgCoapGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgCoapGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgCoapGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgCoapGetTrace =
  os.getMimicAgentAgentNumProtocolMsgCoapGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgDhcpGetArgs =
  os.getMimicAgentAgentNumProtocolMsgDhcpGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgDhcpGetConfig =
  os.getMimicAgentAgentNumProtocolMsgDhcpGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgDhcpGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgDhcpGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgDhcpGetTrace =
  os.getMimicAgentAgentNumProtocolMsgDhcpGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgDhcpParams =
  os.getMimicAgentAgentNumProtocolMsgDhcpParams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgIpmiGetArgs =
  os.getMimicAgentAgentNumProtocolMsgIpmiGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgIpmiGetConfig =
  os.getMimicAgentAgentNumProtocolMsgIpmiGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgIpmiGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgIpmiGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgIpmiGetTrace =
  os.getMimicAgentAgentNumProtocolMsgIpmiGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgIpmiGetAttr =
  os.getMimicAgentAgentNumProtocolMsgIpmiGetAttr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgIpmiSetAttrValue =
  os.putMimicAgentAgentNumProtocolMsgIpmiSetAttrValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttClientGetProtstate =
  os.getMimicAgentAgentNumProtocolMsgMqttClientGetProtstate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttClientGetState =
  os.getMimicAgentAgentNumProtocolMsgMqttClientGetState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttClientMessageCard =
  os.getMimicAgentAgentNumProtocolMsgMqttClientMessageCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttr =
  os.getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValue =
  os.putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNum =
  os.putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbort =
  os.putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnect =
  os.putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnect =
  os.putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddr =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNot =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNot.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientID =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTime =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectAction =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectAction.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPassword =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetPortPort =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetPortPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsername =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsg =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQos =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetain =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopic =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCard =
  os.getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttr =
  os.getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttr.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValue =
  os.putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNum =
  os.putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttGetArgs =
  os.getMimicAgentAgentNumProtocolMsgMqttGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttGetConfig =
  os.getMimicAgentAgentNumProtocolMsgMqttGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgMqttGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgMqttGetTrace =
  os.getMimicAgentAgentNumProtocolMsgMqttGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalInterval =
  os.putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalInterval.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalInterval =
  os.putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalInterval.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValue =
  os.putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValue.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgNetflowFlowList =
  os.getMimicAgentAgentNumProtocolMsgNetflowFlowList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgNetflowGetArgs =
  os.getMimicAgentAgentNumProtocolMsgNetflowGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgNetflowGetConfig =
  os.getMimicAgentAgentNumProtocolMsgNetflowGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgNetflowGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgNetflowGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgNetflowGetTrace =
  os.getMimicAgentAgentNumProtocolMsgNetflowGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowHalt =
  os.putMimicAgentAgentNumProtocolMsgNetflowHalt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowReload =
  os.putMimicAgentAgentNumProtocolMsgNetflowReload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowResume =
  os.putMimicAgentAgentNumProtocolMsgNetflowResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIP =
  os.putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileName =
  os.putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgProxyGetArgs =
  os.getMimicAgentAgentNumProtocolMsgProxyGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgProxyGetConfig =
  os.getMimicAgentAgentNumProtocolMsgProxyGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgProxyGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgProxyGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgProxyGetTrace =
  os.getMimicAgentAgentNumProtocolMsgProxyGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPort =
  os.postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPort =
  os.getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgProxyPortList =
  os.getMimicAgentAgentNumProtocolMsgProxyPortList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePort =
  os.deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgProxyPortStartPort =
  os.putMimicAgentAgentNumProtocolMsgProxyPortStartPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgProxyPortStopPort =
  os.putMimicAgentAgentNumProtocolMsgProxyPortStopPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSflowGetArgs =
  os.getMimicAgentAgentNumProtocolMsgSflowGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSflowGetConfig =
  os.getMimicAgentAgentNumProtocolMsgSflowGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSflowGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgSflowGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSflowGetTrace =
  os.getMimicAgentAgentNumProtocolMsgSflowGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSflowHalt =
  os.putMimicAgentAgentNumProtocolMsgSflowHalt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSflowReload =
  os.putMimicAgentAgentNumProtocolMsgSflowReload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSflowResume =
  os.putMimicAgentAgentNumProtocolMsgSflowResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmptcpGetArgs =
  os.getMimicAgentAgentNumProtocolMsgSnmptcpGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmptcpGetConfig =
  os.getMimicAgentAgentNumProtocolMsgSnmptcpGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmptcpGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgSnmptcpGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmptcpGetTrace =
  os.getMimicAgentAgentNumProtocolMsgSnmptcpGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPort =
  os.putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPort =
  os.putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPort =
  os.getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasList =
  os.getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyView =
  os.postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyView.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClear =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessName =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3AccessList =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3AccessList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3GetConfig =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3GetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineid =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineboots =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineboots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineid =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetime =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityName =
  os.postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClear =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupName =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3GroupList =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3GroupList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValue =
  os.putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKey =
  os.postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClear =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserName =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3UserList =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3UserList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSave =
  os.putMimicAgentAgentNumProtocolMsgSnmpv3UsmSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilename =
  os.putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSave =
  os.putMimicAgentAgentNumProtocolMsgSnmpv3VacmSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilename =
  os.putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMask =
  os.postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMask.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClear =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewName =
  os.deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSnmpv3ViewList =
  os.getMimicAgentAgentNumProtocolMsgSnmpv3ViewList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSshGetArgs =
  os.getMimicAgentAgentNumProtocolMsgSshGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSshGetConfig =
  os.getMimicAgentAgentNumProtocolMsgSshGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSshGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgSshGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSshGetTrace =
  os.getMimicAgentAgentNumProtocolMsgSshGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPort =
  os.putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPort =
  os.putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPort =
  os.getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgSshIpaliasList =
  os.getMimicAgentAgentNumProtocolMsgSshIpaliasList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSyslogGetArgs =
  os.getMimicAgentAgentNumProtocolMsgSyslogGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSyslogGetConfig =
  os.getMimicAgentAgentNumProtocolMsgSyslogGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSyslogGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgSyslogGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSyslogGetTrace =
  os.getMimicAgentAgentNumProtocolMsgSyslogGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgSyslogGetAttr =
  os.getMimicAgentAgentNumProtocolMsgSyslogGetAttr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgSyslogSendPri =
  os.postMimicAgentAgentNumProtocolMsgSyslogSendPri.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgSyslogSetAttrValue =
  os.putMimicAgentAgentNumProtocolMsgSyslogSetAttrValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPassword =
  os.putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPassword.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommand =
  os.putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommand.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalName =
  os.putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgTelnetGetArgs =
  os.getMimicAgentAgentNumProtocolMsgTelnetGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetGetConfig =
  os.getMimicAgentAgentNumProtocolMsgTelnetGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgTelnetGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetGetTrace =
  os.getMimicAgentAgentNumProtocolMsgTelnetGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPort =
  os.putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPort =
  os.putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPort =
  os.getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPort.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasList =
  os.getMimicAgentAgentNumProtocolMsgTelnetIpaliasList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetServerGetConnections =
  os.getMimicAgentAgentNumProtocolMsgTelnetServerGetConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymap =
  os.getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdb =
  os.getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetServerGetState =
  os.getMimicAgentAgentNumProtocolMsgTelnetServerGetState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdb =
  os.getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUsers =
  os.getMimicAgentAgentNumProtocolMsgTelnetServerGetUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTftpGetArgs =
  os.getMimicAgentAgentNumProtocolMsgTftpGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTftpGetConfig =
  os.getMimicAgentAgentNumProtocolMsgTftpGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTftpGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgTftpGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTftpGetTrace =
  os.getMimicAgentAgentNumProtocolMsgTftpGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfile =
  os.postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfile =
  os.postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameter =
  os.getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValue =
  os.putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStart =
  os.putMimicAgentAgentNumProtocolMsgTftpSessionIDStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTftpSessionIDStatus =
  os.getMimicAgentAgentNumProtocolMsgTftpSessionIDStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStop =
  os.putMimicAgentAgentNumProtocolMsgTftpSessionIDStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTodGetArgs =
  os.getMimicAgentAgentNumProtocolMsgTodGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTodGetConfig =
  os.getMimicAgentAgentNumProtocolMsgTodGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTodGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgTodGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTodGetTrace =
  os.getMimicAgentAgentNumProtocolMsgTodGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetries =
  os.getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgWebGetArgs =
  os.getMimicAgentAgentNumProtocolMsgWebGetArgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgWebGetConfig =
  os.getMimicAgentAgentNumProtocolMsgWebGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgWebGetStatistics =
  os.getMimicAgentAgentNumProtocolMsgWebGetStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgWebGetTrace =
  os.getMimicAgentAgentNumProtocolMsgWebGetTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicAgentAgentNumProtocolMsgWebPortAddPort =
  os.postMimicAgentAgentNumProtocolMsgWebPortAddPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolMsgWebPortExistsPort =
  os.getMimicAgentAgentNumProtocolMsgWebPortExistsPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumProtocolMsgWebPortRemovePort =
  os.deleteMimicAgentAgentNumProtocolMsgWebPortRemovePort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersion =
  os.putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgWebPortStartPort =
  os.putMimicAgentAgentNumProtocolMsgWebPortStartPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgWebPortStopPort =
  os.putMimicAgentAgentNumProtocolMsgWebPortStopPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValue =
  os.putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNot =
  os.putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumProtocolProtGetConfig =
  os.getMimicAgentAgentNumProtocolProtGetConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumReload = os.putMimicAgentAgentNumReload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMimicAgentAgentNumRemove = os.deleteMimicAgentAgentNumRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumResume = os.putMimicAgentAgentNumResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSave = os.putMimicAgentAgentNumSave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetDelayDelay = os.putMimicAgentAgentNumSetDelayDelay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetDropsDrops = os.putMimicAgentAgentNumSetDropsDrops.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetHostHost = os.putMimicAgentAgentNumSetHostHost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetInformTimeoutInformTimeout =
  os.putMimicAgentAgentNumSetInformTimeoutInformTimeout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumSetInterfaceInterface =
  os.putMimicAgentAgentNumSetInterfaceInterface.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumSetMaskMask = os.putMimicAgentAgentNumSetMaskMask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetMibs = os.putMimicAgentAgentNumSetMibs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetOiddirOiddir = os.putMimicAgentAgentNumSetOiddirOiddir.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetOwnerOwner = os.putMimicAgentAgentNumSetOwnerOwner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetPdusizePdusize =
  os.putMimicAgentAgentNumSetPdusizePdusize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumSetPortPort = os.putMimicAgentAgentNumSetPortPort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetPrivdirPrivdir =
  os.putMimicAgentAgentNumSetPrivdirPrivdir.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumSetProtocol = os.putMimicAgentAgentNumSetProtocol.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetReadRead = os.putMimicAgentAgentNumSetReadRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetStartStart = os.putMimicAgentAgentNumSetStartStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetTraceTrace = os.putMimicAgentAgentNumSetTraceTrace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumSetValidateValidate =
  os.putMimicAgentAgentNumSetValidateValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumSetWriteWrite = os.putMimicAgentAgentNumSetWriteWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumStart = os.putMimicAgentAgentNumStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumStop = os.putMimicAgentAgentNumStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumStoreCopyOtherAgent =
  os.putMimicAgentAgentNumStoreCopyOtherAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumStoreExistsVar = os.getMimicAgentAgentNumStoreExistsVar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumStoreGetVar = os.getMimicAgentAgentNumStoreGetVar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumStoreList = os.getMimicAgentAgentNumStoreList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumStoreLreplaceVarIndex =
  os.putMimicAgentAgentNumStoreLreplaceVarIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumStorePersistsVar =
  os.getMimicAgentAgentNumStorePersistsVar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumStoreSetVarPersist =
  os.putMimicAgentAgentNumStoreSetVarPersist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumStoreUnsetVar = os.putMimicAgentAgentNumStoreUnsetVar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMimicAgentAgentNumTimerScriptAddScriptIntervalArg =
  os.postMimicAgentAgentNumTimerScriptAddScriptIntervalArg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArg =
  os.deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumTimerScriptList = os.getMimicAgentAgentNumTimerScriptList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMimicAgentAgentNumTrapConfigAddIPPort =
  os.postMimicAgentAgentNumTrapConfigAddIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicAgentAgentNumTrapConfigDeleteIPPort =
  os.deleteMimicAgentAgentNumTrapConfigDeleteIPPort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumTrapConfigList = os.getMimicAgentAgentNumTrapConfigList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumTrapList = os.getMimicAgentAgentNumTrapList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMimicAgentAgentNumValueAddObjectInstance =
  os.postMimicAgentAgentNumValueAddObjectInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueEvalObjectInstance =
  os.getMimicAgentAgentNumValueEvalObjectInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueGetObjectInstanceVariable =
  os.getMimicAgentAgentNumValueGetObjectInstanceVariable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueInfoObject = os.getMimicAgentAgentNumValueInfoObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumValueInstancesObject =
  os.getMimicAgentAgentNumValueInstancesObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueListOID = os.getMimicAgentAgentNumValueListOID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumValueMevalObjInsArray =
  os.getMimicAgentAgentNumValueMevalObjInsArray.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueMgetObjInsVarArray =
  os.getMimicAgentAgentNumValueMgetObjInsVarArray.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueMibObject = os.getMimicAgentAgentNumValueMibObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumValueMset = os.putMimicAgentAgentNumValueMset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicAgentAgentNumValueMunset = os.putMimicAgentAgentNumValueMunset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumValueNameOID = os.getMimicAgentAgentNumValueNameOID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumValueOidObject = os.getMimicAgentAgentNumValueOidObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMimicAgentAgentNumValueRemoveObjectInstance =
  os.deleteMimicAgentAgentNumValueRemoveObjectInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumValueSetObjectInstanceVariable =
  os.putMimicAgentAgentNumValueSetObjectInstanceVariable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueSplitOID = os.getMimicAgentAgentNumValueSplitOID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicAgentAgentNumValueStateGetObject =
  os.getMimicAgentAgentNumValueStateGetObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumValueStateSetObjectState =
  os.putMimicAgentAgentNumValueStateSetObjectState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicAgentAgentNumValueUnsetObjectInstanceVariable =
  os.putMimicAgentAgentNumValueUnsetObjectInstanceVariable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicAgentAgentNumValueVariablesObjectInstance =
  os.getMimicAgentAgentNumValueVariablesObjectInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicClearFirstAgentNumLastAgentNum =
  os.putMimicClearFirstAgentNumLastAgentNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetActiveDataList = os.getMimicGetActiveDataList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicGetActiveList = os.getMimicGetActiveList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetCfgfile = os.getMimicGetCfgfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetCfgfileChanged = os.getMimicGetCfgfileChanged.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicGetChangedConfigList = os.getMimicGetChangedConfigList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicGetChangedStateList = os.getMimicGetChangedStateList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicGetClients = os.getMimicGetClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetConfiguredList = os.getMimicGetConfiguredList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicGetInterfaces = os.getMimicGetInterfaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetLast = os.getMimicGetLast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetLog = os.getMimicGetLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetMax = os.getMimicGetMax.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetNetaddr = os.getMimicGetNetaddr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetNetdev = os.getMimicGetNetdev.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetProduct = os.getMimicGetProduct.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetProtocols = os.getMimicGetProtocols.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetReturn = os.getMimicGetReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicGetVersion = os.getMimicGetVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNum =
  os.putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicMgetInfoArray = os.getMimicMgetInfoArray.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicProtocolMsgCoapGetStatsHdr = os.getMimicProtocolMsgCoapGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgDhcpGetStatsHdr = os.getMimicProtocolMsgDhcpGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgIpmiGetStatsHdr = os.getMimicProtocolMsgIpmiGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgMqttGetStatsHdr = os.getMimicProtocolMsgMqttGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgNetflowGetStatsHdr =
  os.getMimicProtocolMsgNetflowGetStatsHdr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicProtocolMsgProxyGetStatsHdr = os.getMimicProtocolMsgProxyGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgSflowGetStatsHdr = os.getMimicProtocolMsgSflowGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgSnmptcpGetStatsHdr =
  os.getMimicProtocolMsgSnmptcpGetStatsHdr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicProtocolMsgSshGetStatsHdr = os.getMimicProtocolMsgSshGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgSyslogGetStatsHdr = os.getMimicProtocolMsgSyslogGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgTelnetGetStatsHdr = os.getMimicProtocolMsgTelnetGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgTftpGetStatsHdr = os.getMimicProtocolMsgTftpGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgTodGetStatsHdr = os.getMimicProtocolMsgTodGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicProtocolMsgWebGetStatsHdr = os.getMimicProtocolMsgWebGetStatsHdr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicSave = os.putMimicSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicSaveasCfgFileFirstAgentNumLastAgentNum =
  os.putMimicSaveasCfgFileFirstAgentNumLastAgentNum.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicSetLog = os.putMimicSetLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicSetNetdev = os.putMimicSetNetdev.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicSetPersistent = os.putMimicSetPersistent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicStart = os.putMimicStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicStop = os.putMimicStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicStoreExistsVar = os.getMimicStoreExistsVar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicStoreGetVar = os.getMimicStoreGetVar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicStoreList = os.getMimicStoreList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicStoreLreplaceVarIndex = os.putMimicStoreLreplaceVarIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMimicStorePersistsVar = os.getMimicStorePersistsVar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicStoreSetVarPersist = os.putMimicStoreSetVarPersist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMimicStoreUnsetVar = os.putMimicStoreUnsetVar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMimicTerminate = os.putMimicTerminate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMimicTimerScriptAddScriptIntervalArg =
  os.postMimicTimerScriptAddScriptIntervalArg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMimicTimerScriptDeleteScriptIntervalArg =
  os.deleteMimicTimerScriptDeleteScriptIntervalArg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMimicTimerScriptList = os.getMimicTimerScriptList.handler(async ({ input }) => { throw new Error('Not implemented') })

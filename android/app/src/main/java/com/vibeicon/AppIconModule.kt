package com.vibeicon

import android.content.ComponentName
import android.content.pm.PackageManager
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class AppIconModule(
  private val context: ReactApplicationContext
) : ReactContextBaseJavaModule(context) {

  override fun getName(): String = "AppIconManager"

  @ReactMethod
  fun changeIcon(icon: String) {
    val pm = context.packageManager

    val main = ComponentName(context, "com.vibeicon.MainActivity")
    val festival = ComponentName(context, "com.vibeicon.FestivalAlias")
    val dark = ComponentName(context, "com.vibeicon.DarkAlias")

    // Disable all
    pm.setComponentEnabledSetting(
      main,
      PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
      PackageManager.DONT_KILL_APP
    )

    pm.setComponentEnabledSetting(
      festival,
      PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
      PackageManager.DONT_KILL_APP
    )

    pm.setComponentEnabledSetting(
      dark,
      PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
      PackageManager.DONT_KILL_APP
    )

    // Enable selected
    val target = when (icon) {
      "Festival" -> festival
      "Dark" -> dark
      else -> main
    }

    pm.setComponentEnabledSetting(
      target,
      PackageManager.COMPONENT_ENABLED_STATE_ENABLED,
      PackageManager.DONT_KILL_APP
    )
  }
}

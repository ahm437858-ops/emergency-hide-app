import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, PermissionsAndroid, Platform } from 'react-native';
import RNFS from 'react-native-fs';

export default function App() {

  const handleEmergencyHide = async () => {
    const backupDir = "/storage/emulated/0/.sys_backup_data/";

    try {
      if (Platform.OS === 'android') {
        // طلب إذن الكتابة العادي لتأكيد صلاحية النظام
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );
        
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert("خطأ", "يجب إعطاء صلاحية الملفات للتطبيق يدوياً من إعدادات الهاتف ليعمل.");
          return;
        }
      }

      // 1. إنشاء المجلد السري إذا لم يكن موجوداً
      const dirExists = await RNFS.exists(backupDir);
      if (!dirExists) {
        await RNFS.mkdir(backupDir);
      }

      // 2. نقل مجلد DCIM كاملاً بلمح البصر
      const dcimSrc = "/storage/emulated/0/DCIM";
      if (await RNFS.exists(dcimSrc)) {
        await RNFS.moveFile(dcimSrc, backupDir + "DCIM");
      }

      // 3. نقل مجلد MIUI/Gallery كاملاً
      const miuiSrc = "/storage/emulated/0/MIUI/Gallery";
      if (await RNFS.exists(miuiSrc)) {
        await RNFS.moveFile(miuiSrc, backupDir + "MIUI_Gallery");
      }

      // 4. نقل مجلد كاش معرض شاومي
      const cacheSrc = "/storage/emulated/0/Android/data/com.miui.gallery/files";
      if (await RNFS.exists(cacheSrc)) {
        await RNFS.moveFile(cacheSrc, backupDir + "Android_Gallery_files");
      }

      Alert.alert("تم بنجاح", "تم تأمين كافة الملفات وإخفائها بنجاح.");
    } catch (error) {
      Alert.alert("تنبيه هام", "تأكد من الذهاب لإعدادات الهاتف وتفعيل إذن 'الوصول لجميع الملفات' يدوياً للتطبيق.");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleEmergencyHide}>
        <Text style={styles.buttonText}>Emergency Hide</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  button: { width: 260, height: 260, borderRadius: 130, backgroundColor: '#cc0000', justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: '#fff' },
  buttonText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});

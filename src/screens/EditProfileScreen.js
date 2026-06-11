import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import AppButton from '../components/AppButton';
import Screen from '../components/Screen';
import { useTheme } from '../context/ThemeContext';

const profileSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .min(2, 'Name must have at least 2 characters')
    .max(40, 'Name must be 40 characters or less')
    .required('Name is required'),
  bio: Yup.string()
    .trim()
    .min(10, 'Bio must have at least 10 characters')
    .max(180, 'Bio must be 180 characters or less')
    .required('Bio is required')
});

export default function EditProfileScreen({ navigation, profile, onSaveProfile }) {
  const { theme } = useTheme();

  return (
    <Screen>
      <Text style={[styles.title, { color: theme.colors.text }]}>Edit Profile</Text>
      <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
        Update your name and bio with validated inputs.
      </Text>

      <Formik
        initialValues={{ name: profile.name, bio: profile.bio }}
        validationSchema={profileSchema}
        onSubmit={(values) => {
          onSaveProfile({
            ...profile,
            name: values.name.trim(),
            bio: values.bio.trim()
          });
          navigation.goBack();
        }}
      >
        {({ handleBlur, handleChange, handleSubmit, values, errors, touched }) => (
          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={[styles.label, { color: theme.colors.text }]}>Name</Text>
              <TextInput
                value={values.name}
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                placeholder="Your name"
                placeholderTextColor={theme.colors.muted}
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.input,
                    borderColor: touched.name && errors.name ? theme.colors.danger : theme.colors.border,
                    color: theme.colors.text
                  }
                ]}
              />
              {touched.name && errors.name ? (
                <Text style={[styles.error, { color: theme.colors.danger }]}>{errors.name}</Text>
              ) : null}
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: theme.colors.text }]}>Bio</Text>
              <TextInput
                value={values.bio}
                onChangeText={handleChange('bio')}
                onBlur={handleBlur('bio')}
                placeholder="Short bio"
                placeholderTextColor={theme.colors.muted}
                multiline
                textAlignVertical="top"
                style={[
                  styles.input,
                  styles.bioInput,
                  {
                    backgroundColor: theme.colors.input,
                    borderColor: touched.bio && errors.bio ? theme.colors.danger : theme.colors.border,
                    color: theme.colors.text
                  }
                ]}
              />
              {touched.bio && errors.bio ? (
                <Text style={[styles.error, { color: theme.colors.danger }]}>{errors.bio}</Text>
              ) : null}
            </View>

            <View style={styles.actions}>
              <AppButton title="Save Changes" onPress={handleSubmit} />
              <AppButton title="Cancel" variant="ghost" onPress={() => navigation.goBack()} />
            </View>
          </View>
        )}
      </Formik>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
    marginBottom: 6
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24
  },
  form: {
    gap: 18
  },
  field: {
    gap: 8
  },
  label: {
    fontSize: 15,
    fontWeight: '800'
  },
  input: {
    minHeight: 52,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16
  },
  bioInput: {
    minHeight: 140,
    paddingTop: 14,
    lineHeight: 24
  },
  error: {
    fontSize: 13,
    fontWeight: '700'
  },
  actions: {
    gap: 12,
    marginTop: 4
  }
});

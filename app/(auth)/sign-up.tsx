import CustomButton from "@/components/custom-button";
import InputField from "@/components/input-field";
import { images } from "@/constants";
import { Image, ScrollView, Text, View } from "react-native";

export default function SignUp() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="flex-1 bg-white">
        <View className="relative w-full h-[250px]">
          <Image source={images.signUpCar} className="z-0 w-full h-[250px]" />
          <Text className="absolute bottom-5 left-5 text-2xl text-black font-JakartaSemiBold">
            Create Your Account
          </Text>
        </View>

        <View className="p-5">
          <InputField label="Full Name" />
          <InputField label="Email" />
          <InputField label="Password" />
          <InputField label="Confirm Password" />
          <CustomButton title="Sign Up" />
        </View>
      </View>
    </ScrollView>
  );
}

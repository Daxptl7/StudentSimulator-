import dbConnect from "@/lib/db";
import User from "@/models/User";

const DEFAULT_USER_EMAIL = "single_user_mode@dxlife.app";

export async function getOrCreateDefaultUser() {
    await dbConnect();

    let user = await User.findOne({ email: DEFAULT_USER_EMAIL });

    if (!user) {
        user = await User.create({
            email: DEFAULT_USER_EMAIL,
            name: "Student",
            image: "", // Optional placeholder
            semester: 4,
            themePref: "light"
        });
    }

    return user;
}

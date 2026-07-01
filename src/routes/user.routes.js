import { Router } from "express";
import { loginUser, logoutUser, refreshAccessToken, registerUser } from "../controllers/user.controller.js";
import { upload } from "../Middlewares/multer.middleware.js"; 
import { verifyJWT } from "../Middlewares/Auth.middleware.js";

const router = Router()

router.route('/register').post(
    upload.fields([
        {
            name :"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1

        }
    ]),
    registerUser)

router.route("/login").post(loginUser)
router.route("/logout").post(verifyJWT,logoutUser)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/channel/:userName").get(getUserChannelProfile)
router.route("/watch-history").get(verifyJWT, getUserWatchHistory)
router.route("/update-detail").patch(verifyJWT, updateUserDetail)
router.route("/update-avatar").patch(verifyJWT, upload.single("avatar"), updateUserAvatar)
router.route("/update-cover-image").patch(verifyJWT, upload.single("coverImage"), updateUserCoverImage)
router.route("/update-password").post(verifyJWT, changePassword)
router.route("/current-user").get(verifyJWT, getCurrentUser)


export default router;
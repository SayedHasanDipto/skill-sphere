"use client";

import { useSession } from "@/lib/auth-client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ArrowLeft, Loader2, Save, User, Image as ImageIcon } from "lucide-react";

export default function EditProfilePage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login?redirect=/my-profile/edit");
    }
    if (session?.user) {
      setName(session.user.name || "");
      setImageUrl(session.user.image || "");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    setSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: imageUrl.trim() || undefined,
      });
      if (error) {
        toast.error(error.message || "Update failed. Please try again.");
      } else {
        toast.success("Profile updated successfully! ✅");
        router.push("/my-profile");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/my-profile"
        className="inline-flex items-center gap-2 text-sm text-base-content/60 hover:text-primary transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Profile
      </Link>

      <div className="bg-base-100 rounded-3xl border border-base-300 shadow-sm p-8">
        <h1 className="text-2xl font-extrabold text-neutral mb-2">Update Profile</h1>
        <p className="text-sm text-base-content/50 mb-8">
          Update your display name and profile picture.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Preview */}
          <div className="flex items-center gap-4 p-4 bg-base-200 rounded-2xl">
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt="Preview"
                className="w-16 h-16 rounded-2xl object-cover ring-4 ring-primary/20"
                onError={(e) => { e.target.style.display = "none"; }}
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center ring-4 ring-primary/20">
                <span className="text-xl font-extrabold text-primary">
                  {name.charAt(0).toUpperCase() || "?"}
                </span>
              </div>
            )}
            <div>
              <p className="font-bold text-neutral">{name || "Your Name"}</p>
              <p className="text-xs text-base-content/40">{session.user.email}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral mb-1.5">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-primary" />
                Full Name
              </span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
              className="input input-bordered w-full rounded-xl focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral mb-1.5">
              <span className="flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-primary" />
                Profile Image URL
              </span>
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/your-photo.jpg"
              className="input input-bordered w-full rounded-xl focus:outline-none focus:border-primary"
            />
            <p className="text-xs text-base-content/40 mt-1">
              Enter a public image URL. Paste a link from Imgur, Cloudinary, etc.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary flex-1 rounded-xl font-bold gap-2 disabled:opacity-70"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {saving ? "Saving..." : "Update Information"}
            </button>
            <Link href="/my-profile" className="btn btn-outline rounded-xl font-bold">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

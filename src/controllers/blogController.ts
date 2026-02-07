import type { Response } from "express";
import Blog from "../models/Blog";
import type { AuthRequest } from "../middlewares/authMiddleware";

export const createBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { title, content } = req.body as { title: string; content: string };
    if (!title || !content) {
      return res.status(400).json({
        message: "Missing fields",
      });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
    const blog = await Blog.create({
      title,
      content,
      imageUrl,
      author: req.userId,
    });

    return res.status(201).json({
      blog,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create blog",
    });
  }
};

// list blogs
export const listBlogs = async (req: AuthRequest, res: Response) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    return res.json(blogs);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to list blogs",
    });
  }
};

// get blog by id
export const getBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const blog = await Blog.findById(id).populate("author", "name email");
    if (!blog)
      return res.status(404).json({
        messagge: "not found",
      });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get blog ",
    });
  }
};

// update blog
export const updateBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const blog = await Blog.findById(id);
    if (!blog)
      return res.status(404).json({
        message: "Not Found",
      });
    if (blog.author.toString() !== req.userId)
      return res.status(403).json({
        message: "Forbidden",
      });

    if (req.file) {
      blog.imageUrl = `/uploads/${req.file.filename}`;
    }

    await blog.save();
    return res.json(blog);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update blog",
    });
  }
};

export const deleteBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params as { id: string };
    const blog = await Blog.findById(id);
    if (!blog)
      return res.status(404).json({
        message: "Not Found",
      });

    if (blog.author.toString() !== req.userId)
      return res.status(403).json({
        message: "Forbidden",
      });
    await blog.deleteOne();
    return res.json({
      messsage: "Deleted successs",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete blog ",
    });
  }
};
 